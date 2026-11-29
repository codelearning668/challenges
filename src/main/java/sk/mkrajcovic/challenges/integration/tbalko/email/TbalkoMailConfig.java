package sk.mkrajcovic.challenges.integration.tbalko.email;

import static sk.mkrajcovic.challenges.util.Text.isBlank;

import lombok.Getter;

/**
 * Provides validated configuration required by the Tbalko Mail API integration.
 * <p>
 * Fails during application startup instead of on the first delivery attempt
 * when the integration is not configured.
 */
@Getter
public class TbalkoMailConfig {

	private final String authToken;

	public TbalkoMailConfig(String authToken) {
		this.authToken = authToken;
		verifyMandatoryPropertiesAreDefined();
	}

	private void verifyMandatoryPropertiesAreDefined() {
		if (isBlank(authToken)) {
			throw new IllegalStateException(
				"Configure challenges.tbalko.mail.auth_token");
		}
	}
}