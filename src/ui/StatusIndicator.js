/**
 * Visual indicator showing active profile per character
 * @module ui/StatusIndicator
 */

import { logger } from '../utils/logger.js';
import { storage } from '../utils/storage.js';

/**
 * Status indicator UI component
 */
export class StatusIndicator {
  constructor() {
    this.indicators = new Map();
  }

  /**
   * Initialize status indicators
   */
  initialize() {
    try {
      logger.info('Initializing Status Indicators');

      // TODO: Set up mutation observer to detect character UI changes
      // this._setupObserver();

      logger.info('Status Indicators initialized');
    } catch (error) {
      logger.error('Failed to initialize Status Indicators', error);
    }
  }

  /**
   * Create or update indicator for a character
   * @param {string} characterId - Character identifier
   * @param {HTMLElement} characterElement - Character's DOM element
   */
  updateIndicator(characterId, characterElement) {
    try {
      void characterElement;
      const binding = storage.getBinding(characterId);

      if (!binding) {
        this.removeIndicator(characterId);
        return;
      }

      let indicator = this.indicators.get(characterId);

      if (!indicator) {
        indicator = this._createIndicatorElement(binding);
        this.indicators.set(characterId, indicator);

        // TODO: Append to appropriate location in character element
        // characterElement.appendChild(indicator);
      } else {
        this._updateIndicatorContent(indicator, binding);
      }

      logger.debug(`Updated indicator for character ${characterId}`, { binding });
    } catch (error) {
      logger.error(`Failed to update indicator for character ${characterId}`, error);
    }
  }

  /**
   * Create indicator DOM element
   * @private
   * @param {string} profileName - Profile name to display
   * @returns {HTMLElement} Indicator element
   */
  _createIndicatorElement(profileName) {
    const indicator = document.createElement('div');
    indicator.className = 'character-profile-indicator';
    indicator.innerHTML = `
      <span class="profile-indicator-icon">🔗</span>
      <span class="profile-indicator-text">${this._escapeHtml(profileName)}</span>
    `;
    indicator.title = `Bound to profile: ${profileName}`;

    return indicator;
  }

  /**
   * Update indicator content
   * @private
   * @param {HTMLElement} indicator - Indicator element
   * @param {string} profileName - Profile name
   */
  _updateIndicatorContent(indicator, profileName) {
    const textElement = indicator.querySelector('.profile-indicator-text');
    if (textElement) {
      textElement.textContent = profileName;
    }
    indicator.title = `Bound to profile: ${profileName}`;
  }

  /**
   * Remove indicator for a character
   * @param {string} characterId - Character identifier
   */
  removeIndicator(characterId) {
    try {
      const indicator = this.indicators.get(characterId);

      if (indicator && indicator.parentNode) {
        indicator.parentNode.removeChild(indicator);
      }

      this.indicators.delete(characterId);
      logger.debug(`Removed indicator for character ${characterId}`);
    } catch (error) {
      logger.error(`Failed to remove indicator for character ${characterId}`, error);
    }
  }

  /**
   * Show temporary active state on indicator
   * @param {string} characterId - Character identifier
   * @param {number} [duration=2000] - Duration in milliseconds
   */
  showActiveState(characterId, duration = 2000) {
    try {
      const indicator = this.indicators.get(characterId);

      if (!indicator) return;

      indicator.classList.add('active');

      setTimeout(() => {
        indicator.classList.remove('active');
      }, duration);

      logger.debug(`Showing active state for character ${characterId}`);
    } catch (error) {
      logger.error(`Failed to show active state for character ${characterId}`, error);
    }
  }

  /**
   * Refresh all indicators
   */
  refreshAll() {
    try {
      // TODO: Query all character elements and update their indicators
      logger.info('Refreshing all status indicators');
    } catch (error) {
      logger.error('Failed to refresh indicators', error);
    }
  }

  /**
   * Setup mutation observer to detect character UI changes
   * @private
   */
  _setupObserver() {
    // TODO: Implement MutationObserver to watch for character element changes
    // const observer = new MutationObserver(mutations => {
    //   this.refreshAll();
    // });
    // observer.observe(targetElement, {
    //   childList: true,
    //   subtree: true,
    // });
  }

  /**
   * Escape HTML to prevent XSS
   * @private
   * @param {string} text - Text to escape
   * @returns {string} Escaped text
   */
  _escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  /**
   * Cleanup all indicators
   */
  destroy() {
    this.indicators.forEach((indicator, characterId) => {
      this.removeIndicator(characterId);
    });
    this.indicators.clear();
    logger.info('Status Indicators destroyed');
  }
}

// Export singleton instance
export const statusIndicator = new StatusIndicator();
