/**
 * Character data persistence utilities
 * Manages storage and retrieval of character-specific profile bindings
 * @module utils/storage
 */

import { logger } from './logger.js';
import { extension_settings } from '../../../../../extensions.js';
import { saveSettingsDebounced } from '../../../../../../script.js';

const STORAGE_KEY = 'character_profile_binder';

/**
 * Storage manager for character profile bindings
 */
export class StorageManager {
  constructor() {
    this.data = this._load();
  }

  /**
   * Load data from extension settings
   * @private
   * @returns {Object} Storage data object
   */
  _load() {
    try {
      if (!extension_settings[STORAGE_KEY]) {
        extension_settings[STORAGE_KEY] = {
          bindings: {},
          version: '0.1.1',
        };
      }
      logger.debug('Loaded storage data', extension_settings[STORAGE_KEY]);
      return extension_settings[STORAGE_KEY];
    } catch (error) {
      logger.error('Failed to load storage data', error);
      return { bindings: {}, version: '0.1.1' };
    }
  }

  /**
   * Save data to extension settings
   * @private
   */
  _save() {
    try {
      extension_settings[STORAGE_KEY] = this.data;
      saveSettingsDebounced();
      logger.debug('Saved storage data', this.data);
    } catch (error) {
      logger.error('Failed to save storage data', error);
    }
  }

  /**
   * Get profile binding for a character
   * @param {string} characterId - Character identifier
   * @returns {string|null} Profile id or null if not bound
   */
  getBinding(characterId) {
    try {
      const binding = this.data.bindings[characterId] || null;
      logger.debug(`Retrieved binding for ${characterId}`, binding);
      return binding;
    } catch (error) {
      logger.error(`Failed to get binding for ${characterId}`, error);
      return null;
    }
  }

  /**
   * Set profile binding for a character
   * @param {string} characterId - Character identifier
   * @param {string} profileId - Profile id to bind
   */
  setBinding(characterId, profileId) {
    try {
      if (!characterId) {
        throw new Error('Character ID is required');
      }

      this.data.bindings[characterId] = profileId;
      this._save();
      logger.info(`Bound character ${characterId} to profile ${profileId}`);
    } catch (error) {
      logger.error(`Failed to set binding for ${characterId}`, error);
      throw error;
    }
  }

  /**
   * Remove profile binding for a character
   * @param {string} characterId - Character identifier
   */
  removeBinding(characterId) {
    try {
      delete this.data.bindings[characterId];
      this._save();
      logger.info(`Removed binding for character ${characterId}`);
    } catch (error) {
      logger.error(`Failed to remove binding for ${characterId}`, error);
    }
  }

  /**
   * Get all bindings
   * @returns {Object} Map of character IDs to profile names
   */
  getAllBindings() {
    return { ...this.data.bindings };
  }

  /**
   * Clear all bindings
   */
  clearAllBindings() {
    try {
      this.data.bindings = {};
      this._save();
      logger.info('Cleared all profile bindings');
    } catch (error) {
      logger.error('Failed to clear bindings', error);
    }
  }
}

// Export singleton instance
export const storage = new StorageManager();
