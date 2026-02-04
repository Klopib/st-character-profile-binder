/**
 * UI component for injecting profile dropdown into character settings panel
 * @module ui/CharacterSettings
 */

import { logger } from '../utils/logger.js';
import { storage } from '../utils/storage.js';
import { profileAPI } from '../api/profiles.js';
import { this_chid } from '../../../../../../script.js';

/**
 * Character settings UI component manager
 */
export class CharacterSettingsUI {
  constructor() {
    this.dropdown = null;
    this.container = null;
  }

  /**
   * Initialize and inject UI into character settings
   * @async
   */
  async initialize() {
    try {
      logger.info('Initializing Character Settings UI');

      await this._createUI();
      this._attachEventListeners();

      logger.info('Character Settings UI initialized');
    } catch (error) {
      logger.error('Failed to initialize Character Settings UI', error);
    }
  }

  /**
   * Create UI elements
   * @private
   * @async
   */
  async _createUI() {
    try {
      // Create container div
      this.container = document.createElement('div');
      this.container.className = 'character-profile-binder-settings';
      this.container.innerHTML = `
        <div class="inline-drawer">
          <div class="inline-drawer-toggle inline-drawer-header">
            <b>API Connection Profile</b>
            <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
          </div>
          <div class="inline-drawer-content">
            <label for="character-profile-select">
              Bind this character to a specific API profile:
            </label>
            <select id="character-profile-select" class="text_pole">
              <option value="">-- Default (No Override) --</option>
            </select>
            <small class="profile-binder-help">
              When this character speaks in a group chat, SillyTavern will automatically
              switch to the selected profile.
            </small>
          </div>
        </div>
      `;

      this.dropdown = this.container.querySelector('#character-profile-select');

      const settingsPanel = document.getElementById('character_popup');
      if (settingsPanel) {
        settingsPanel.appendChild(this.container);
      }

      // Populate dropdown with profiles
      await this._populateProfiles();

      logger.debug('UI elements created');
    } catch (error) {
      logger.error('Failed to create UI elements', error);
      throw error;
    }
  }

  /**
   * Populate dropdown with available profiles
   * @private
   * @async
   */
  async _populateProfiles() {
    try {
      const profiles = await profileAPI.getProfileOptions();

      // Clear existing options (except default)
      while (this.dropdown.options.length > 1) {
        this.dropdown.remove(1);
      }

      // Add profile options
      profiles.forEach(profile => {
        const option = document.createElement('option');
        option.value = profile.id;
        option.textContent = profile.name;
        this.dropdown.appendChild(option);
      });

      logger.debug(`Populated ${profiles.length} profiles in dropdown`);
    } catch (error) {
      logger.error('Failed to populate profiles dropdown', error);
    }
  }

  /**
   * Attach event listeners to UI elements
   * @private
   */
  _attachEventListeners() {
    if (!this.dropdown) return;

    this.dropdown.addEventListener('change', event => {
      this._handleProfileChange(event.target.value);
    });

    logger.debug('Event listeners attached');
  }

  /**
   * Handle profile selection change
   * @private
   * @param {string} profileId - Selected profile id
   */
  _handleProfileChange(profileId) {
    try {
      const characterId = this._getCurrentCharacterId();

      if (!characterId) {
        logger.warn('No character ID available');
        return;
      }

      if (profileId === '') {
        storage.removeBinding(characterId);
        logger.info(`Removed profile binding for character ${characterId}`);
      } else {
        storage.setBinding(characterId, profileId);
        logger.info(`Bound character ${characterId} to profile ${profileId}`);
      }

      // Show user feedback
      this._showFeedback('Profile binding updated');
    } catch (error) {
      logger.error('Failed to handle profile change', error);
      this._showError('Failed to update profile binding');
    }
  }

  /**
   * Get current character ID from ST context
   * @private
   * @returns {string|null} Character ID
   */
  _getCurrentCharacterId() {
    return this_chid;
  }

  /**
   * Update UI to reflect current character's binding
   * @param {string} characterId - Character identifier
   */
  updateForCharacter(characterId) {
    try {
      const binding = storage.getBinding(characterId);

      if (this.dropdown) {
        this.dropdown.value = binding || '';
      }

      logger.debug(`Updated UI for character ${characterId}`, { binding });
    } catch (error) {
      logger.error(`Failed to update UI for character ${characterId}`, error);
    }
  }

  /**
   * Show success feedback to user
   * @private
   * @param {string} message - Feedback message
   */
  _showFeedback(message) {
    // TODO: Use ST's toastr or notification system
    logger.info(message);
  }

  /**
   * Show error feedback to user
   * @private
   * @param {string} message - Error message
   */
  _showError(message) {
    // TODO: Use ST's toastr or notification system
    logger.error(message);
  }

  /**
   * Cleanup and remove UI elements
   */
  destroy() {
    if (this.container && this.container.parentNode) {
      this.container.parentNode.removeChild(this.container);
    }
    this.dropdown = null;
    this.container = null;
    logger.info('Character Settings UI destroyed');
  }
}

// Export singleton instance
export const characterSettingsUI = new CharacterSettingsUI();
