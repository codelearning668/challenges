package sk.mkrajcovic.challenges.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import sk.mkrajcovic.challenges.context.CallContext;
import sk.mkrajcovic.challenges.context.UserDetail;
import sk.mkrajcovic.challenges.enums.MessageCodeConstants;
import sk.mkrajcovic.challenges.exception.Conflict;
import sk.mkrajcovic.challenges.model.User;
import sk.mkrajcovic.challenges.repository.persistence.UserRepository;
import sk.mkrajcovic.challenges.repository.util.EntityUtils;
import sk.mkrajcovic.challenges.security.UserRoles;

@Service
@RequiredArgsConstructor
public class UserService {

	private static final Logger LOG = LoggerFactory.getLogger(UserService.class);

	private final UserRepository userRepository;
	private final PasswordEncoder passwordEncoder;
	private final NotificationConfigurationService notificationConfigService;

	private final CallContext callContext;

	/**
	 * Returns the read-only details of the user authenticated
	 * for the current request.
	 *
	 * @return the details of the currently authenticated user
	 */
	public UserDetail getUserInfo() {
		return callContext.getCurrentUser();
	}

	/**
	 * Registers a new user with the specified username and password.
	 * <p>
	 * The password is encoded before it is persisted.<br>
	 * The new user is enabled and is assigned to PARTICIPANT role.
	 *
	 * @param username name for the new user
	 * @param rawPassword unencoded password for the new user
	 * @throws Conflict if the specified username is already registered
	 */
	@Transactional
	public void registerNewUser(String username, String rawPassword, String emailAddress) {
		verifyUsernameIsAvailable(username);

		var newUser = new User();
		newUser.setUsername(username);
		newUser.setPassword(passwordEncoder.encode(rawPassword));
		newUser.setEmailAddress(emailAddress);
		newUser.setEnabled(true);
		newUser.addAuthority(UserRoles.PARTICIPANT);

		var registeredUser = userRepository.save(newUser);
		LOG.info("Registered new user '{}'", username);

		notificationConfigService.createDefaultConfiguration(registeredUser);
	}

	private void verifyUsernameIsAvailable(String username) {
		if (userRepository.existsById(username)) {
			throw new Conflict(MessageCodeConstants.USERNAME_ALREADY_TAKEN);
		}
	}

	/**
	 * Updates the current user own email address.
	 * can be null - effectively removing his/hers email address from the application
	 * @param newEmailAddress
	 */
	@Transactional
	public void updateUserEmailAddress(String newEmailAddress) {
		var user = EntityUtils.getExistingEntityById(userRepository, callContext.getCurrentUser().username());
		user.setEmailAddress(newEmailAddress);
		userRepository.save(user);

		// no logs for email addresses; they are sensitive data
		LOG.debug("Updated email address for user '{}'", user.getUsername());
	}
}
