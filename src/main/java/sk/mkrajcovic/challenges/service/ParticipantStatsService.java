package sk.mkrajcovic.challenges.service;

import java.util.List;

import org.springframework.stereotype.Service;

import lombok.RequiredArgsConstructor;
import sk.mkrajcovic.challenges.model.read.ParticipantStats;
import sk.mkrajcovic.challenges.repository.persistence.ParticipantStatsRepository;
import sk.mkrajcovic.challenges.search.SearchParticipantStatsCriteria;
import sk.mkrajcovic.challenges.util.Value;

@Service
@RequiredArgsConstructor
public class ParticipantStatsService {

	private final ParticipantStatsRepository participantStatsRepository;

	public List<ParticipantStats> searchParticipantStats(SearchParticipantStatsCriteria searchCriteria) {
		searchCriteria = Value.firstNonNull(searchCriteria, new SearchParticipantStatsCriteria());
		return participantStatsRepository.findParticipantStats(searchCriteria);
	}

}
