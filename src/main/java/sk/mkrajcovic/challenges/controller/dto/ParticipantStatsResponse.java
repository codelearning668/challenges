package sk.mkrajcovic.challenges.controller.dto;

public record ParticipantStatsResponse (
	String name,
	int firstPlace,
	int secondPlace,
	int thirdPlace,
	int dns,
	int prticipations
)
{ }
