package sk.mkrajcovic.challenges.controller;

import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.hasItem;
import static org.hamcrest.Matchers.not;
import static sk.mkrajcovic.challenges.test.util.HttpCodes.OK;

import java.time.LocalDate;
import java.util.UUID;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;

import io.restassured.response.Response;
import sk.mkrajcovic.challenges.controller.InitHelper;
import sk.mkrajcovic.challenges.model.Car;
import sk.mkrajcovic.challenges.model.Challenge;
import sk.mkrajcovic.challenges.model.Participant;
import sk.mkrajcovic.challenges.model.Simulator;
import sk.mkrajcovic.challenges.model.Track;
import sk.mkrajcovic.challenges.repository.persistence.CarRepository;
import sk.mkrajcovic.challenges.repository.persistence.ChallengeRepository;
import sk.mkrajcovic.challenges.repository.persistence.ParticipantRepository;
import sk.mkrajcovic.challenges.repository.persistence.SimulatorRepository;
import sk.mkrajcovic.challenges.repository.persistence.TrackRepository;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
class ParticipantStatsControllerTest {

	private static final String PARTICIPANT_STATS_URI = "/participant/stats";
	private static final int ASSETTO_CORSA_SIMULATOR_ID = 1;
	private static final int WRC_GENERATIONS_SIMULATOR_ID = 3;

	@LocalServerPort
	int port;

	@Autowired
	private InitHelper helper;

	@Autowired
	private SimulatorRepository simulatorRepository;

	@Autowired
	private TrackRepository trackRepository;

	@Autowired
	private CarRepository carRepository;

	@Autowired
	private ChallengeRepository challengeRepository;

	@Autowired
	private ParticipantRepository participantRepository;

	@BeforeEach
	void setUp() {
		helper.init(port);
	}

	@Test
	void filtersByParticipantName() {
		var target = createParticipant("target-" + UUID.randomUUID(), ASSETTO_CORSA_SIMULATOR_ID, LocalDate.now().minusDays(2));
		var excluded = createParticipant("excluded-" + UUID.randomUUID(), ASSETTO_CORSA_SIMULATOR_ID, LocalDate.now().minusDays(2));

		searchStats("participantName", target.name())
			.then()
			.statusCode(OK)
			.body("name", hasItem(target.name()))
			.body("name", not(hasItem(excluded.name())));
	}

	@Test
	void filtersBySimulatorId() {
		var target = createParticipant("target-" + UUID.randomUUID(), WRC_GENERATIONS_SIMULATOR_ID, LocalDate.now().minusDays(2));
		var excluded = createParticipant("excluded-" + UUID.randomUUID(), ASSETTO_CORSA_SIMULATOR_ID, LocalDate.now().minusDays(2));

		searchStats("simulatorId", target.simulatorId())
			.then()
			.statusCode(OK)
			.body("name", hasItem(target.name()))
			.body("name", not(hasItem(excluded.name())));
	}

	@Test
	void filtersByTrackId() {
		var target = createParticipant("target-" + UUID.randomUUID(), ASSETTO_CORSA_SIMULATOR_ID, LocalDate.now().minusDays(2));
		var excluded = createParticipant("excluded-" + UUID.randomUUID(), ASSETTO_CORSA_SIMULATOR_ID, LocalDate.now().minusDays(2));

		searchStats("trackId", target.trackId())
			.then()
			.statusCode(OK)
			.body("name", hasItem(target.name()))
			.body("name", not(hasItem(excluded.name())));
	}

	@Test
	void filtersByCarId() {
		var target = createParticipant("target-" + UUID.randomUUID(), ASSETTO_CORSA_SIMULATOR_ID, LocalDate.now().minusDays(2));
		var excluded = createParticipant("excluded-" + UUID.randomUUID(), ASSETTO_CORSA_SIMULATOR_ID, LocalDate.now().minusDays(2));

		searchStats("carId", target.carId())
			.then()
			.statusCode(OK)
			.body("name", hasItem(target.name()))
			.body("name", not(hasItem(excluded.name())));
	}

	@Test
	void filtersByFromDate() {
		var target = createParticipant("target-" + UUID.randomUUID(), ASSETTO_CORSA_SIMULATOR_ID, LocalDate.now().minusDays(2));
		var excluded = createParticipant("excluded-" + UUID.randomUUID(), ASSETTO_CORSA_SIMULATOR_ID, LocalDate.now().minusDays(4));

		searchStats("from", LocalDate.now().minusDays(3).toString())
			.then()
			.statusCode(OK)
			.body("name", hasItem(target.name()))
			.body("name", not(hasItem(excluded.name())));
	}

	@Test
	void filtersByToDate() {
		var target = createParticipant("target-" + UUID.randomUUID(), ASSETTO_CORSA_SIMULATOR_ID, LocalDate.now().minusDays(4));
		var excluded = createParticipant("excluded-" + UUID.randomUUID(), ASSETTO_CORSA_SIMULATOR_ID, LocalDate.now().minusDays(2));

		searchStats("to", LocalDate.now().minusDays(3).toString())
			.then()
			.statusCode(OK)
			.body("name", hasItem(target.name()))
			.body("name", not(hasItem(excluded.name())));
	}

	private ParticipantFixture createParticipant(String participantName, int simulatorId, LocalDate endDate) {
		Simulator simulator = simulatorRepository.findById(simulatorId).orElseThrow();
		String resourceSuffix = UUID.randomUUID().toString();

		var track = new Track();
		track.setName("track-" + resourceSuffix);
		track.setSimulator(simulator);
		track.setFromDlc(false);
		track = trackRepository.save(track);

		var car = new Car();
		car.setBrand("brand-" + resourceSuffix);
		car.setName("car-" + resourceSuffix);
		car.setSimulator(simulator);
		car.setFromDlc(false);
		car = carRepository.save(car);

		var challenge = new Challenge();
		challenge.setTrack(track);
		challenge.setCar(car);
		challenge.setEndDate(endDate);
		challenge = challengeRepository.save(challenge);

		var participant = new Participant();
		participant.setName(participantName);
		participant.setChallenge(challenge);
		participantRepository.save(participant);

		return new ParticipantFixture(participantName, simulatorId, track.getId(), car.getId());
	}

	private Response searchStats(String parameter, Object value) {
		return given()
			.param(parameter, value)
		.when()
			.get(PARTICIPANT_STATS_URI);
	}

	private record ParticipantFixture(String name, int simulatorId, int trackId, int carId) { }
}
