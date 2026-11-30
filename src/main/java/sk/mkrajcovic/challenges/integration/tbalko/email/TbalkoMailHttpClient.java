package sk.mkrajcovic.challenges.integration.tbalko.email;

import java.io.IOException;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;

import sk.mkrajcovic.challenges.mail.EmailDeliveryException;

/**
 * Executes HTTP requests required by the Tbalko integration.
 * <p>
 * Reuses one JDK HTTP client for Tbalko Mail API requests.
 */
public class TbalkoMailHttpClient {

	private final HttpClient httpClient = HttpClient.newBuilder()
		.connectTimeout(Duration.ofSeconds(5))
		.build();

	/**
	 * Sends an HTTP request and returns its text response.
	 *
	 * @param request request to send
	 * @return response returned by Tbalko
	 */
	public HttpResponse<String> send(HttpRequest request) {
		try {
			return httpClient.send(request, HttpResponse.BodyHandlers.ofString(StandardCharsets.UTF_8));
		} catch (IOException ioex) {
			throw new EmailDeliveryException("Tbalko request failed", ioex);
		} catch (InterruptedException iex) {
			Thread.currentThread().interrupt();
			throw new EmailDeliveryException("Tbalko request was interrupted", iex);
		}
	}
}
