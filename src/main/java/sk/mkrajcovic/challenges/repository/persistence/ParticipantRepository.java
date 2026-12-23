package sk.mkrajcovic.challenges.repository.persistence;

import java.util.Optional;
import java.util.Set;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import sk.mkrajcovic.challenges.model.Participant;

@Repository
public interface ParticipantRepository extends JpaRepository<Participant, Integer> {

	public Optional<Participant> findByChallengeIdAndName(Integer challengeId, String participantName);

	public void deleteByChallengeIdAndName(Integer challengeId, String name);

	@Query("SELECT p.name from Participant p where p.challenge.id = :challengeId")
	public Set<String> findChallengeRegisteredParticipantNames(Integer challengeId);

}
