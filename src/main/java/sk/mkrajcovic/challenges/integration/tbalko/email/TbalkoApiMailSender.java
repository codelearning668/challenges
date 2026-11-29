package sk.mkrajcovic.challenges.integration.tbalko.email;

import static java.nio.charset.StandardCharsets.UTF_8;

import java.net.URI;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;

import lombok.RequiredArgsConstructor;
import sk.mkrajcovic.challenges.mail.Email;
import sk.mkrajcovic.challenges.mail.EmailDeliveryException;
import sk.mkrajcovic.challenges.mail.EmailSender;

@RequiredArgsConstructor
public class TbalkoApiMailSender implements EmailSender {

	private static final Logger LOG = LoggerFactory.getLogger(TbalkoApiMailSender.class);

	// TODO: update the SEND_URI - we are waiting for the real endpoint
	private static final URI SEND_URI = URI.create("http://localhost:8700/proxy/email");
	private static final String AUTH_TOKEN_HEADER = "x-proxy-mail-auth-token";

	private final TbalkoMailConfig mailConfig;
	private final TbalkoMailHttpClient httpClient;
	private final ObjectMapper jsonMapper;

	@Override
	public void send(Email email) {
		var httpRequest = createRequest(email);
		var httpResponse = httpClient.send(httpRequest);
		verifyTbalkoAcceptedEmail(httpResponse);

		logEmailAcceptedForDelivery(email);
	}

	private HttpRequest createRequest(Email email) {
		return HttpRequest.newBuilder(SEND_URI)
			.timeout(Duration.ofSeconds(10))
			.header(AUTH_TOKEN_HEADER, mailConfig.getAuthToken())
			.header("Content-Type", "application/json; charset=UTF-8")
			.POST(HttpRequest.BodyPublishers.ofString(createJsonRequestBody(email), UTF_8))
			.build();
	}

	private String createJsonRequestBody(Email email) {
	    try {
	        return jsonMapper.writeValueAsString(mapToTbalkoEmail(email));
	    } catch (JsonProcessingException e) {
	        throw new EmailDeliveryException("Failed to serialize Tbalko email request", e);
	    }
	}

	private TbalkoEmail mapToTbalkoEmail(Email email) {
	    return new TbalkoEmail(
            email.getSubject(),
            email.getTextBody(),
            email.getTo(),
            email.getCc(),
            email.getBcc()
	    );
	}

	private void verifyTbalkoAcceptedEmail(HttpResponse<String> response) {
		int statusCode = response.statusCode();
		if (statusCode / 100 != 2) {
			throw new EmailDeliveryException("Tbalko Mail API rejected the email: HTTP " + statusCode);
		}
	}

	private void logEmailAcceptedForDelivery(Email email) {
		LOG.info("Tbalko accepted email for delivery; recipientCount={}, ccRecipientCount={}, bccRecipientCount={}",
			email.getTo().size(),
			email.getCc().size(),
			email.getBcc().size()
		);
	}

	private record TbalkoEmail(
        String subject,
        String message,
        List<String> to,
        List<String> cc,
        List<String> bcc) {
	}
}
