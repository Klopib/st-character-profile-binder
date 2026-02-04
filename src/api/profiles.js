/**
 * API wrapper for fetching connection profiles from SillyTavern settings
 * @module api/profiles
 */

import { logger } from '../utils/logger.js';
import { extension_settings } from '../../../../../extensions.js';

/**
 * Profile API client for SillyTavern connection profiles
 */
export class ProfileAPI {
  /**
   * Fetch all available connection profiles from ST settings
   * @async
   * @returns {Promise<Array<Object>>} Array of profile objects
   * @throws {Error} If API request fails
   */
  async fetchProfiles() {
    try {
      logger.debug('Fetching connection profiles from extension_settings');

      // Access ST's connection manager profiles from extension_settings
      if (!extension_settings?.connectionManager?.profiles) {
        logger.warn('No connection profiles found in extension_settings');
        return [];
      }

      const profiles = extension_settings.connectionManager.profiles;
      logger.info(`Fetched ${profiles.length} connection profiles`);
      return profiles;
    } catch (error) {
      logger.error('Failed to fetch connection profiles', error);
      throw new Error(`Profile fetch failed: ${error.message}`);
    }
  }

  /**
   * Get profile options for UI dropdown
   * @async
   * @returns {Promise<Array<{id: string, name: string}>>} Array of profile id/name pairs
   */
  async getProfileOptions() {
    try {
      const profiles = await this.fetchProfiles();
      const options = profiles
        .map(profile => ({ id: profile.id, name: profile.name }))
        .filter(profile => profile.id && profile.name)
        .sort((a, b) => a.name.localeCompare(b.name));
      logger.debug('Retrieved profile options', options);
      return options;
    } catch (error) {
      logger.error('Failed to get profile options', error);
      return [];
    }
  }

  /**
   * Get profile by name
   * @async
   * @param {string} profileName - Name of the profile to retrieve
   * @returns {Promise<Object|null>} Profile object or null if not found
   */
  async getProfileByName(profileName) {
    try {
      const profiles = await this.fetchProfiles();
      const profile = profiles.find(p => p.name === profileName);

      if (!profile) {
        logger.warn(`Profile not found: ${profileName}`);
        return null;
      }

      logger.debug(`Retrieved profile: ${profileName}`, profile);
      return profile;
    } catch (error) {
      logger.error(`Failed to get profile: ${profileName}`, error);
      return null;
    }
  }

  /**
   * Get profile by id
   * @async
   * @param {string} profileId - Id of the profile to retrieve
   * @returns {Promise<Object|null>} Profile object or null if not found
   */
  async getProfileById(profileId) {
    try {
      const profiles = await this.fetchProfiles();
      const profile = profiles.find(p => p.id === profileId);

      if (!profile) {
        logger.warn(`Profile not found: ${profileId}`);
        return null;
      }

      logger.debug(`Retrieved profile: ${profileId}`, profile);
      return profile;
    } catch (error) {
      logger.error(`Failed to get profile: ${profileId}`, error);
      return null;
    }
  }

  /**
   * Validate if a profile exists
   * @async
   * @param {string} profileName - Name of the profile to validate
   * @returns {Promise<boolean>} True if profile exists
   */
  async validateProfile(profileName) {
    try {
      const profile = await this.getProfileByName(profileName);
      return profile !== null;
    } catch (error) {
      logger.error(`Failed to validate profile: ${profileName}`, error);
      return false;
    }
  }

  /**
   * Get list of profile names for UI dropdown
   * @async
   * @returns {Promise<Array<string>>} Array of profile names
   */
  async getProfileNames() {
    try {
      const profiles = await this.fetchProfiles();
      const names = profiles.map(p => p.name);
      logger.debug('Retrieved profile names', names);
      return names;
    } catch (error) {
      logger.error('Failed to get profile names', error);
      return [];
    }
  }
}

// Export singleton instance
export const profileAPI = new ProfileAPI();
