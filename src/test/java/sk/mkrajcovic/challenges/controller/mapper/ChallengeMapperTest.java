package sk.mkrajcovic.challenges.controller.mapper;

import static org.junit.jupiter.api.Assertions.assertAll;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.math.BigDecimal;
import java.time.Duration;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Set;

import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;

import sk.mkrajcovic.challenges.model.Car;
import sk.mkrajcovic.challenges.model.Challenge;
import sk.mkrajcovic.challenges.model.ConversationEntry;
import sk.mkrajcovic.challenges.model.Participant;
import sk.mkrajcovic.challenges.model.Simulator;
import sk.mkrajcovic.challenges.model.SimulatorType;
import sk.mkrajcovic.challenges.model.Track;
import sk.mkrajcovic.challenges.model.read.ChallengeDetail;
import sk.mkrajcovic.challenges.test.util.EntityTestUtils;

class ChallengeMapperTest {

	@Test
	void shouldMapChallengeToDetailResponse() {
		var track = createTrack();
		var car = createCar();

		var bestLapTime = Duration.ofMinutes(123).plusSeconds(45);

		var participant = new Participant();
		EntityTestUtils.setId(participant, 30);
		participant.setName("John");
		participant.setBestLapTime(bestLapTime);

		var challenge = new Challenge();
		EntityTestUtils.setId(challenge, 1);
		challenge.setEndDate(LocalDate.of(2026, 9, 30));
		challenge.setTrack(track);
		challenge.setCar(car);
		challenge.setBestParticipantName("John");
		challenge.setBestLapTime(null);
		challenge.setParticipants(Set.of(participant));
		challenge.setConversation(List.of());

		var response = ChallengeMapper.toDetailResponse(challenge);

		assertAll(() -> assertEquals(1, response.getChallengeId()),
			() -> assertEquals(LocalDate.of(2026, 9, 30), response.getChallengeEndDate()),
			() -> assertEquals("Assetto Corsa", response.getSimulatorName()),
			() -> assertEquals(10, response.getTrackId()),
			() -> assertEquals("Slovakia", response.getTrackCountry()),
			() -> assertEquals("Slovakia Ring", response.getTrackName()),
			() -> assertEquals(BigDecimal.valueOf(5.922), response.getTrackLengthKm()),
			() -> assertEquals(20, response.getCarId()),
			() -> assertEquals("BMW", response.getCarBrand()),
			() -> assertEquals("M3", response.getCarName()),
			() -> assertEquals(510, response.getCarHorsePower()),
			() -> assertEquals(650, response.getCarTorque()),
			() -> assertEquals("John", response.getBestParticipantName()),
			() -> Assertions.assertNull(response.getBestLapTime()),
			() -> assertEquals(1, response.getParticipants().size()),
			() -> assertEquals(30, response.getParticipants().getFirst().participantId()),
			() -> assertEquals("John", response.getParticipants().getFirst().participantName()),
			() -> assertEquals(bestLapTime, response.getParticipants().getFirst().participantBestLapTime()));
	}

	@Test
	void shouldMapChallengeWithoutParticipants() {
		var challenge = new Challenge();
		EntityTestUtils.setId(challenge, 1);
		challenge.setTrack(createTrack());
		challenge.setCar(createCar());
		challenge.setParticipants(Set.of());
		challenge.setConversation(List.of());

		var response = ChallengeMapper.toDetailResponse(challenge);
		assertTrue(response.getParticipants().isEmpty());
	}

	@Test
	void shouldMapConversationEntriesAndPreserveTheirChronologicalOrder() throws ReflectiveOperationException {
		var firstCreatedAt = LocalDateTime.of(2026, 10, 19, 14, 32, 10);
		var replyCreatedAt = firstCreatedAt.plusMinutes(2);
		var lapTime = Duration.ofMinutes(1).plusSeconds(42).plusMillis(537);

		var firstEntry = createConversationEntry(81, null, "Good luck everyone!", "John", lapTime, firstCreatedAt);
		var reply = createConversationEntry(82, 81, "Thanks, you too!", "Michael", null, replyCreatedAt);

		var challenge = new Challenge();
		challenge.setTrack(createTrack());
		challenge.setCar(createCar());
		challenge.setParticipants(Set.of());
		challenge.setConversation(List.of(firstEntry, reply));

		var response = ChallengeMapper.toDetailResponse(challenge);

		assertAll(
			() -> assertEquals(2, response.getConversation().size()),
			() -> assertEquals(81, response.getConversation().get(0).entryId()),
			() -> assertEquals("Good luck everyone!", response.getConversation().get(0).message()),
			() -> assertEquals("John", response.getConversation().get(0).participantName()),
			() -> assertEquals(lapTime, response.getConversation().get(0).participantLapTimeAtPosting()),
			() -> assertEquals(firstCreatedAt, response.getConversation().get(0).createdAt()),
			() -> assertEquals(82, response.getConversation().get(1).entryId()),
			() -> assertEquals(81, response.getConversation().get(1).parentEntryId()),
			() -> assertEquals("Thanks, you too!", response.getConversation().get(1).message()),
			() -> assertEquals("Michael", response.getConversation().get(1).participantName()),
			() -> Assertions.assertNull(response.getConversation().get(1).participantLapTimeAtPosting()),
			() -> assertEquals(replyCreatedAt, response.getConversation().get(1).createdAt()));
	}

	@Test
	void shouldMapParticipantToDetailResponse() {
		var bestLapTime = Duration.ofMinutes(118).plusSeconds(25);

		var participant = new Participant();
		EntityTestUtils.setId(participant, 42);
		participant.setName("Michael");
		participant.setBestLapTime(bestLapTime);

		var response = ChallengeMapper.toParticipantDetailResponse(participant);

		assertAll(
			() -> assertEquals(42, response.participantId()),
			() -> assertEquals("Michael", response.participantName()),
			() -> assertEquals(bestLapTime, response.participantBestLapTime()));
	}

	@Test
	void shouldRejectNullChallenge() {
		var exception = assertThrows(NullPointerException.class, () -> ChallengeMapper.toDetailResponse(null));
		assertEquals("challenge cannot be null in order to map its values", exception.getMessage());
	}

	@Test
	void shouldRejectNullParticipant() {
		var exception = assertThrows(
			NullPointerException.class,
			() -> ChallengeMapper.toParticipantDetailResponse(null)
		);
		assertEquals("participant cannot be null in order to map its values", exception.getMessage());
	}

	@Test
	void shouldMapChallengeDetailToSummaryResponse() {
		var challengeDetail = new ChallengeDetail() {

			@Override
			public Integer getId() {
				return 1;
			}

			@Override
			public String getTitle() { return "Best title in the world"; }

			@Override
			public LocalDate getEndDate() {
				return LocalDate.of(2026, 9, 30);
			}
			
			@Override
			public String getBestParticipantName() {
				return "John";
			}

			@Override
			public Duration getBestLapTime() {
				return null;
			}

			@Override
			public SimulatorType getSimulatorType() {
				return SimulatorType.ASSETTO_CORSA;
			}

			@Override
			public String getTrackName() {
				return "Slovakia Ring";
			}

			@Override
			public String getTrackCountry() {
				return "Slovakia";
			}

			@Override
			public String getCarBrand() {
				return "BMW";
			}

			@Override
			public String getCarName() {
				return "M3";
			}
		};

		var response = ChallengeMapper.toSummaryResponse(challengeDetail);

		assertAll(
			() -> assertEquals(1, response.challengeId()),
			() -> assertEquals("Best title in the world", response.challengeTitle()),
			() -> assertEquals(LocalDate.of(2026, 9, 30), response.challengeEndDate()),
			() -> assertEquals("Assetto Corsa", response.simulatorName()),
			() -> assertEquals("John", response.bestParticipantName()),
			() -> Assertions.assertNull(response.bestLapTime()),
			() -> assertEquals("Slovakia Ring", response.trackName()),
			() -> assertEquals("Slovakia", response.trackCountry()),
			() -> assertEquals("BMW", response.carBrand()),
			() -> assertEquals("M3", response.carName()));
	}

	@Test
	void shouldRejectNullChallengeDetail() {
		var exception = assertThrows(NullPointerException.class, () -> ChallengeMapper.toSummaryResponse(null));
		assertEquals("challengeDetail cannot be null in order to map its values", exception.getMessage());
	}

	private static Track createTrack() {
		var track = new Track();
		EntityTestUtils.setId(track, 10);
		track.setCountry("Slovakia");
		track.setName("Slovakia Ring");
		track.setLengthKm(BigDecimal.valueOf(5.922));
		track.setSimulator(createSimulator());
		return track;
	}

	private static Car createCar() {
		var car = new Car();
		EntityTestUtils.setId(car, 20);
		car.setBrand("BMW");
		car.setName("M3");
		car.setHorsePower(510);
		car.setTorque(650);
		car.setSimulator(createSimulator());
		return car;
	}

	private static Simulator createSimulator() {
		var simulator = new Simulator();
		simulator.setType(SimulatorType.ASSETTO_CORSA);
		return simulator;
	}

	private static ConversationEntry createConversationEntry(
			Integer id,
			Integer parentEntryId,
			String content,
			String participantName,
			Duration lapTime,
			LocalDateTime createdAt) throws ReflectiveOperationException {

		var entry = new ConversationEntry();
		EntityTestUtils.setId(entry, id);
		entry.setParentEntryId(parentEntryId);
		entry.setContent(content);
		entry.setParticipantName(participantName);
		entry.setParticipantLapTimeAtPosting(lapTime);

		var createdAtField = entry.getClass().getSuperclass().getDeclaredField("createdAt");
		createdAtField.setAccessible(true);
		createdAtField.set(entry, createdAt);
		return entry;
	}
}
