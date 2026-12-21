package sk.mkrajcovic.challenges.controller.mapper;

import static org.junit.jupiter.api.Assertions.assertAll;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import org.junit.jupiter.api.Test;

import sk.mkrajcovic.challenges.model.read.ParticipantStats;

class ParticipantStatsMapperTest {

	@Test
	void shouldMapParticipantStatsToResponse() {
		var stats = new ParticipantStats() {

			@Override
			public String getName() {
				return "John";
			}

			@Override
			public int getFirstPlace() {
				return 3;
			}

			@Override
			public int getSecondPlace() {
				return 2;
			}

			@Override
			public int getThirdPlace() {
				return 1;
			}

			@Override
			public int getParticipations() {
				return 9;
			}

			@Override
			public int getDns() {
				return 4;
			}
		};

		var response = ParticipantStatsMapper.toResponse(stats);

		assertAll(
			() -> assertEquals("John", response.name()),
			() -> assertEquals(3, response.firstPlace()),
			() -> assertEquals(2, response.secondPlace()),
			() -> assertEquals(1, response.thirdPlace()),
			() -> assertEquals(4, response.dns()),
			() -> assertEquals(9, response.prticipations())
		);
	}

	@Test
	void shouldRejectNullParticipantStatsWhenMappingToResponse() {
		var exception = assertThrows(NullPointerException.class, () -> ParticipantStatsMapper.toResponse(null));

		assertEquals("stats argument must not be null here", exception.getMessage());
	}
}
