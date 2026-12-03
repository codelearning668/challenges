package sk.mkrajcovic.challenges.controller;

import static org.springframework.http.HttpStatus.NO_CONTENT;
import static org.springframework.http.MediaType.APPLICATION_JSON_VALUE;
import static sk.mkrajcovic.challenges.security.UserRoles.ADMIN;
import static sk.mkrajcovic.challenges.security.UserRoles.PARTICIPANT;

import java.util.List;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import jakarta.annotation.security.RolesAllowed;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Positive;
import lombok.RequiredArgsConstructor;
import sk.mkrajcovic.challenges.controller.api.ChallengeApi;
import sk.mkrajcovic.challenges.controller.dto.ChallengeDetailResponse;
import sk.mkrajcovic.challenges.controller.dto.ChallengeSummaryResponse;
import sk.mkrajcovic.challenges.controller.dto.CreateChallengeRequest;
import sk.mkrajcovic.challenges.controller.dto.CreateConversationEntryRequest;
import sk.mkrajcovic.challenges.controller.dto.UpdateChallengeEndDateRequest;
import sk.mkrajcovic.challenges.controller.dto.UpdateLapTimeRequest;
import sk.mkrajcovic.challenges.controller.mapper.ChallengeMapper;
import sk.mkrajcovic.challenges.controller.util.CreatedResponseEntity;
import sk.mkrajcovic.challenges.search.SearchChallengesCriteria;
import sk.mkrajcovic.challenges.service.ChallengeService;
import sk.mkrajcovic.challenges.service.ParticipantService;

@RestController
@RequiredArgsConstructor
@RequestMapping("/challenges")
class ChallengeController implements ChallengeApi {

	private final ChallengeService challengeService;
	private final ParticipantService participantService;

	@GetMapping(produces = APPLICATION_JSON_VALUE)
	public List<ChallengeSummaryResponse> searchChallenges(@ModelAttribute SearchChallengesCriteria searchCriteria) {
		return challengeService.searchChallenges(searchCriteria).stream()
			.map(ChallengeMapper::toSummaryResponse)
			.toList();
	}

	@GetMapping(path = "/{challengeId}", produces = APPLICATION_JSON_VALUE)
	public ChallengeDetailResponse getChallenge(@PathVariable @Positive Integer challengeId) {
		var challenge = challengeService.getChallenge(challengeId);
		return ChallengeMapper.toDetailResponse(challenge);
	}

	@RolesAllowed({ADMIN, PARTICIPANT})
	@PostMapping(consumes = APPLICATION_JSON_VALUE)
	public CreatedResponseEntity createChallenge(@Valid @RequestBody CreateChallengeRequest challenge) {
		Integer challengeId = challengeService.createChallenge(
				challenge.trackId(),
				challenge.carId(),
				challenge.endDate(),
				challenge.title(),
				challenge.generateTitleByAI()
		);
		return CreatedResponseEntity.create("/challenges/{challengeId}", challengeId);
	}

	@RolesAllowed(PARTICIPANT)
	@PostMapping(path = "/{challengeId}/registration")
	@ResponseStatus(NO_CONTENT)
	public void registerForChallenge(@PathVariable @Positive Integer challengeId) {
		challengeService.registerForChallenge(challengeId);
	}

	@RolesAllowed(PARTICIPANT)
	@DeleteMapping(path = "/{challengeId}/registration")
	@ResponseStatus(NO_CONTENT)
	public void quitChallenge(@PathVariable @Positive Integer challengeId) {
		challengeService.quitChallenge(challengeId);
	}

	@RolesAllowed({ADMIN, PARTICIPANT})
	@PatchMapping(path = "/{challengeId}/participant", consumes = APPLICATION_JSON_VALUE)
	@ResponseStatus(NO_CONTENT)
	public void updateLapTime(
			@PathVariable @Positive Integer challengeId,
			@Valid @RequestBody UpdateLapTimeRequest request) {

		participantService.updateLapTime(challengeId, request.participantName(), request.newLapTime());
	}

	@RolesAllowed(ADMIN)
	@PatchMapping(path = "/{challengeId}", consumes = APPLICATION_JSON_VALUE)
	@ResponseStatus(NO_CONTENT)
	public void updateChallengeEndDate(
			@PathVariable @Positive Integer challengeId,
			@Valid @RequestBody UpdateChallengeEndDateRequest request) {

		challengeService.updateChallengeEndDate(challengeId, request.endDate());
	}

	@RolesAllowed(ADMIN)
	@DeleteMapping(path = "/{challengeId}")
	@ResponseStatus(NO_CONTENT)
	public void deleteChallenge(@PathVariable @Positive Integer challengeId) {
		challengeService.deleteChallenge(challengeId);
	}

	@RolesAllowed(PARTICIPANT)
	@PostMapping(path = "/{challengeId}/conversation", consumes = APPLICATION_JSON_VALUE)
	public CreatedResponseEntity addConversationEntry(
			@PathVariable @Positive Integer challengeId,
			@Valid @RequestBody CreateConversationEntryRequest request) {

		Integer entryId = challengeService.createConversationEntry(challengeId, request.message());
		return CreatedResponseEntity.create("/conversation-entries/{entryId}", entryId);
	}

	@RolesAllowed(PARTICIPANT)
	@PostMapping(path = "/{challengeId}/conversation/{parentEntryId}", consumes = APPLICATION_JSON_VALUE)
	public CreatedResponseEntity addConversationEntry(
			@PathVariable @Positive Integer challengeId,
			@PathVariable @Positive Integer parentEntryId,
			@Valid @RequestBody CreateConversationEntryRequest request) {

		Integer entryId = challengeService.createConversationEntry(challengeId, request.message(), parentEntryId);
		return CreatedResponseEntity.create("/conversation-entries/{entryId}", entryId);
	}

}
