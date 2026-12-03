package sk.mkrajcovic.challenges.model;

import static lombok.AccessLevel.NONE;

import java.time.Duration;
import java.time.LocalDate;
import java.util.List;
import java.util.Set;

import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OrderBy;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import lombok.Getter;
import lombok.Setter;
import sk.mkrajcovic.challenges.util.Text;

@Entity
@Getter @Setter
public class Challenge extends BaseEntity {

	@Column(nullable = true)
	private String title;

	@OneToMany(mappedBy = "challenge", cascade = CascadeType.REMOVE)
	private Set<Participant> participants;

	/*
	 * A challenge uses a car and track from the same simulator.
	 * Its simulator is derived from those resources, so it does
	 * not store a separate simulator reference.
	 */
	@ManyToOne
	private Track track;

	@ManyToOne
	private Car car;

	@Column(nullable = false)
	private LocalDate endDate;

	@Column(length = 100)
	private String bestParticipantName;

	@JdbcTypeCode(SqlTypes.INTERVAL_SECOND)
	private Duration bestLapTime;

	/**
	 * Conversation entries are ordered chronologically from earliest to latest.
	 * Entries with the same creation time are ordered by ID.
	 */
	@OneToMany(mappedBy = "challenge", cascade = CascadeType.REMOVE)
	@OrderBy("createdAt ASC, id ASC")
	private List<ConversationEntry> conversation;

	@Column(length = 100)
	@Setter(NONE)
	@Getter(NONE)
	private String bestParticipantNameSearch;

	@PrePersist
	@PreUpdate
	private void runPreSaveOperations() {
		this.bestParticipantNameSearch = Text.normalizeForSearch(bestParticipantName);
	}

}
