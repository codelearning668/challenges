package sk.mkrajcovic.challenges.integration.tbalko.email;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import com.fasterxml.jackson.databind.ObjectMapper;

import sk.mkrajcovic.challenges.mail.EmailSender;

/**
 * Creates the Tbalko Mail delivery integration only when tbalko is the
 * configured application mail provider.
 */
@Configuration(proxyBeanMethods = false)
@ConditionalOnProperty(prefix = "challenges.mail", name = "provider", havingValue = "tbalko")
public class TbalkoMailConfiguration {

	private static final Logger LOG = LoggerFactory.getLogger(TbalkoMailConfiguration.class);

	TbalkoMailConfiguration() {
		LOG.info("Using tbalko as the email provider");
	}

	@Bean
	TbalkoMailConfig tbalkoMailConfig(@Value("${challenges.tbalko.mail.auth-token:}") String authToken) {
		return new TbalkoMailConfig(authToken);
	}

	@Bean
	TbalkoMailHttpClient tbalkoMailHttpClient() {
		return new TbalkoMailHttpClient();
	}

	@Bean
	EmailSender tbalkoApiMailSender(
		TbalkoMailConfig mailConfig,
		TbalkoMailHttpClient httpClient,
		ObjectMapper objectMapper) {

		return new TbalkoApiMailSender(mailConfig, httpClient, objectMapper);
	}

}
