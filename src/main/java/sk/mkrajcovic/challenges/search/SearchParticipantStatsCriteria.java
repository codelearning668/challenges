package sk.mkrajcovic.challenges.search;

import java.time.LocalDate;

import lombok.Getter;
import lombok.Setter;

@Getter @Setter
public class SearchParticipantStatsCriteria {

	private LocalDate from;
	private LocalDate to;	
	private String participantName;

	private Integer simulatorId;
	private Integer trackId;
	private Integer carId;

}
