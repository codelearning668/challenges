package sk.mkrajcovic.challenges.controller.mapper;

import java.util.Objects;

import lombok.AccessLevel;
import lombok.NoArgsConstructor;
import sk.mkrajcovic.challenges.controller.dto.ParticipantStatsResponse;
import sk.mkrajcovic.challenges.model.read.ParticipantStats;

@NoArgsConstructor(access = AccessLevel.PRIVATE)
public class ParticipantStatsMapper {

	public static ParticipantStatsResponse toResponse(ParticipantStats stats) {
		Objects.requireNonNull(stats, "stats argument must not be null here");

		return new ParticipantStatsResponse(
			stats.getName(),
			stats.getFirstPlace(),
			stats.getSecondPlace(),
			stats.getThirdPlace(),
			stats.getDns(),
			stats.getParticipations()
		);
	}

}
