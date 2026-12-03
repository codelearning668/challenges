package sk.mkrajcovic.challenges.controller.dto;

import java.time.LocalDate;

import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

public record CreateChallengeRequest(

	@NotNull @Positive
	Integer trackId,

	@NotNull @Positive
	Integer carId,

	@NotNull @FutureOrPresent
	LocalDate endDate,

	@Size(max = 50)
	String title,

	boolean generateTitleByAI

) { }
