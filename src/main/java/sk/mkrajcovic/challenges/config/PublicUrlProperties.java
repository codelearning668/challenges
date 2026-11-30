package sk.mkrajcovic.challenges.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "challenges.public")
public record PublicUrlProperties(String baseUrl) {
}

