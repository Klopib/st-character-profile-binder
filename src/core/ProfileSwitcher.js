/**
 * Core profile switching logic
 * Manages automatic profile switching based on character bindings
 * @module core/ProfileSwitcher
 */

import { logger } from '../utils/logger.js';
import { storage } from '../utils/storage.js';
import { commandAPI } from '../api/commands.js';
import { statusIndicator } from '../ui/StatusIndicator.js';

/**
 * Profile switcher manager
 */
export class ProfileSwitcher {
  constructor() {
    this.currentProfile = null;
    this.lastSwitchedCharacter = null;
    this.isSwitching = false;
  }

  /**
   * Initialize profile switcher
   * @async
   */
  async initialize() {
    try {
      logger.info('Initializing Profile Switcher');

      // Get initial profile state
      this.currentProfile = await commandAPI.getCurrentProfile();

      logger.info('Profile Switcher initialized', { currentProfile: this.currentProfile });
    } catch (error) {
      logger.error('Failed to initialize Profile Switcher', error);
    }
  }

  /**
   * Switch profile for a specific character
   * @async
   * @param {string} characterId - Character identifier
   * @returns {Promise<boolean>} True if switch successful or not needed
   */
  async switchForCharacter(characterId) {
    // Prevent concurrent switches
    if (this.isSwitching) {
      logger.debug('Profile switch already in progress, skipping');
      return false;
    }

    try {
      this.isSwitching = true;

      logger.info(`Attempting profile switch for character ${characterId}`);

      // Get character's bound profile
      const targetProfileId = storage.getBinding(characterId);

      if (!targetProfileId) {
        logger.info(`No profile binding for character ${characterId}`);
        return true;
      }

      // Check if already on the correct profile
      if (this.currentProfile === targetProfileId) {
        logger.info(`Profile unchanged (${targetProfileId})`);
        return true;
      }

      // Perform the switch
      logger.info(
        `Switching from ${this.currentProfile} to ${targetProfileId} for character ${characterId}`,
      );

      const success = await commandAPI.switchProfile(targetProfileId);

      if (success) {
        this.currentProfile = targetProfileId;
        this.lastSwitchedCharacter = characterId;

        // Update UI
        statusIndicator.showActiveState(characterId);

        logger.info(`Successfully switched to profile ${targetProfileId}`);
        return true;
      } else {
        logger.error(`Failed to switch to profile ${targetProfileId}`);
        return false;
      }
    } catch (error) {
      logger.error(`Error during profile switch for character ${characterId}`, error);
      return false;
    } finally {
      this.isSwitching = false;
    }
  }

  /**
   * Switch to a specific profile by id or name
   * @async
   * @param {string} profileIdOrName - Profile id or name to switch to
   * @returns {Promise<boolean>} True if switch successful
   */
  async switchToProfile(profileIdOrName) {
    try {
      if (this.currentProfile === profileIdOrName) {
        logger.debug(`Already on profile ${profileIdOrName}`);
        return true;
      }

      const success = await commandAPI.switchProfile(profileIdOrName);

      if (success) {
        this.currentProfile = profileIdOrName;
        logger.info(`Switched to profile ${profileIdOrName}`);
        return true;
      }

      return false;
    } catch (error) {
      logger.error(`Failed to switch to profile ${profileIdOrName}`, error);
      return false;
    }
  }

  /**
   * Get current active profile
   * @returns {string|null} Current profile id
   */
  getCurrentProfile() {
    return this.currentProfile;
  }

  /**
   * Get last character that triggered a switch
   * @returns {string|null} Character identifier
   */
  getLastSwitchedCharacter() {
    return this.lastSwitchedCharacter;
  }

  /**
   * Reset switcher state
   */
  reset() {
    this.lastSwitchedCharacter = null;
    logger.debug('Profile Switcher state reset');
  }

  /**
   * Validate all character bindings against available profiles
   * @async
   * @returns {Promise<Object>} Validation results
   */
  async validateBindings() {
    try {
      const bindings = storage.getAllBindings();
      const results = {
        valid: [],
        invalid: [],
        total: Object.keys(bindings).length,
      };

      for (const [characterId, profileId] of Object.entries(bindings)) {
        // TODO: Validate profile exists
        // const isValid = await profileAPI.validateProfile(profileId);
        const isValid = true;

        if (isValid) {
          results.valid.push({ characterId, profileId });
        } else {
          results.invalid.push({ characterId, profileId });
        }
      }

      logger.info('Binding validation complete', results);
      return results;
    } catch (error) {
      logger.error('Failed to validate bindings', error);
      return { valid: [], invalid: [], total: 0 };
    }
  }
}

// Export singleton instance
export const profileSwitcher = new ProfileSwitcher();
