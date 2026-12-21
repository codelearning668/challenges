package sk.mkrajcovic.challenges.repository.persistence;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import sk.mkrajcovic.challenges.model.Participant;
import sk.mkrajcovic.challenges.model.read.ParticipantStats;
import sk.mkrajcovic.challenges.search.SearchParticipantStatsCriteria;

@Repository
public interface ParticipantStatsRepository extends JpaRepository<Participant, Integer> {

	@Query(value = """
      WITH ranked_participants AS (
          SELECT
              p.id,
              p.name,
              p.best_lap_time,
               ROW_NUMBER() OVER (
                  PARTITION BY p.challenge_id
                  ORDER BY
                      p.best_lap_time ASC NULLS LAST,
                      p.modified_at ASC,
                      p.id ASC
              ) AS position
          FROM challenge c
          JOIN participant p ON p.challenge_id = c.id
          JOIN track tr ON c.track_id = tr.id
          -- must be cast to date, as left side is pointing to midnight and now() is a timestamp
          WHERE c.end_date < NOW()::date

          -- Hibernate binds the nullable native-query parameter as an untyped JDBC NULL.
          -- PostgreSQL cannot infer its type in placeholder IS NULL; so that is the reason for the explicit cast.
          AND (CAST(:#{#criteria.simulatorId} AS integer) IS NULL OR tr.simulator_id = :#{#criteria.simulatorId})
          AND (CAST(:#{#criteria.participantName} AS varchar) IS NULL OR p.name = :#{#criteria.participantName})
          AND (CAST(:#{#criteria.trackId} AS integer) IS NULL OR c.track_id = :#{#criteria.trackId})
          AND (CAST(:#{#criteria.carId} AS integer) IS NULL OR c.car_id = :#{#criteria.carId})
          AND (CAST(:#{#criteria.from} AS date) IS NULL OR c.end_date >= :#{#criteria.from})
          AND (CAST(:#{#criteria.to} AS date) IS NULL OR c.end_date <= :#{#criteria.to})
      )
      SELECT
          name AS "name",
          COUNT(*) FILTER (WHERE position = 1 AND best_lap_time IS NOT NULL) AS "firstPlace",
          COUNT(*) FILTER (WHERE position = 2 AND best_lap_time IS NOT NULL) AS "secondPlace",
          COUNT(*) FILTER (WHERE position = 3 AND best_lap_time IS NOT NULL) AS "thirdPlace",
          COUNT(*) AS "participations",
          COUNT(*) FILTER (WHERE best_lap_time IS NULL) AS "dns"
      FROM ranked_participants
      GROUP BY name
      ORDER BY "firstPlace" DESC
      """, nativeQuery = true)
	List<ParticipantStats> findParticipantStats(@Param("criteria") SearchParticipantStatsCriteria criteria);

}
