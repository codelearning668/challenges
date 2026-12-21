package sk.mkrajcovic.challenges.controller;

import static org.springframework.http.MediaType.APPLICATION_JSON_VALUE;
import static sk.mkrajcovic.challenges.security.UserRoles.ADMIN;
import static sk.mkrajcovic.challenges.security.UserRoles.PARTICIPANT;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.annotation.security.RolesAllowed;
import jakarta.validation.constraints.Positive;
import lombok.RequiredArgsConstructor;
import sk.mkrajcovic.challenges.controller.api.ParticipantApi;
import sk.mkrajcovic.challenges.controller.dto.ParticipantStatsResponse;
import sk.mkrajcovic.challenges.controller.dto.ParticipantTimelineResponse;
import sk.mkrajcovic.challenges.controller.mapper.ParticipantStatsMapper;
import sk.mkrajcovic.challenges.controller.mapper.ParticipantTimelineMapper;
import sk.mkrajcovic.challenges.search.SearchParticipantStatsCriteria;
import sk.mkrajcovic.challenges.service.ParticipantStatsService;
import sk.mkrajcovic.challenges.service.ParticipantTimelineService;

//FIXME: make uri plural as this is the convention which beaks only here
@RestController
@RequestMapping("/participant")
@RequiredArgsConstructor
public class ParticipantController implements ParticipantApi {

	private final ParticipantTimelineService timelineService;
	private final ParticipantStatsService participantStatsService;

	// TODO: make this public - with no authorization
	@RolesAllowed({ADMIN, PARTICIPANT})
	@GetMapping(path = "/{participantId}/timeline", produces = APPLICATION_JSON_VALUE)
	public List<ParticipantTimelineResponse> getParticipantTimeline(@PathVariable @Positive Integer participantId) {
		return timelineService.getTimeline(participantId).stream()
			.map(ParticipantTimelineMapper::toResponse)
			.toList();
	}

	@GetMapping(path = "/stats", produces = APPLICATION_JSON_VALUE)
	public List<ParticipantStatsResponse> listParticipantStats(@ModelAttribute SearchParticipantStatsCriteria searchCriteria) {
		return participantStatsService.searchParticipantStats(searchCriteria).stream()
			.map(ParticipantStatsMapper::toResponse)
			.toList();
	}
}
