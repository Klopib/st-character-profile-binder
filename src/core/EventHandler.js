/**
 * Event handler for group chat character events
 * Listens for character message events and triggers profile switching
 * @module core/EventHandler
 */

import { logger } from '../utils/logger.js';
import { profileSwitcher } from './ProfileSwitcher.js';
import { characterSettingsUI } from '../ui/CharacterSettings.js';
import { eventSource, event_types } from '../../../../../../script.js';
import { getContext } from '../../../../../extensions.js';

/**
 * Event handler for monitoring group chat events
 */
export class EventHandler {
  constructor() {
    this.isActive = false;
    this.eventListeners = [];
  }

  /**
   * Initialize event listeners
   */
  initialize() {
    try {
      logger.info('Initializing Event Handler');

      this._registerEventListeners();
      this.isActive = true;

      logger.info('Event Handler initialized');
    } catch (error) {
      logger.error('Failed to initialize Event Handler', error);
    }
  }

  /**
   * Register all necessary event listeners
   * @private
   */
  _registerEventListeners() {
    // Listen for GROUP_MEMBER_DRAFTED event (fires before character speaks)
    const draftedHandler = characterId => {
      this._handleCharacterDrafted(characterId);
    };
    eventSource.on(event_types.GROUP_MEMBER_DRAFTED, draftedHandler);
    this.eventListeners.push({ event: event_types.GROUP_MEMBER_DRAFTED, handler: draftedHandler });

    // Listen for chat changes to reset state
    const chatChangedHandler = () => {
      this._handleChatChanged();
    };
    eventSource.on(event_types.CHAT_CHANGED, chatChangedHandler);
    this.eventListeners.push({ event: event_types.CHAT_CHANGED, handler: chatChangedHandler });

    // Update UI binding when character editor opens
    const characterEditorOpenedHandler = characterId => {
      this._handleCharacterEditorOpened(characterId);
    };
    eventSource.on(event_types.CHARACTER_EDITOR_OPENED, characterEditorOpenedHandler);
    this.eventListeners.push({
      event: event_types.CHARACTER_EDITOR_OPENED,
      handler: characterEditorOpenedHandler,
    });

    logger.debug('Event listeners registered');
  }

  /**
   * Handle character drafted event (before message generation)
   * @private
   * @param {string} characterId - Character identifier
   */
  async _handleCharacterDrafted(characterId) {
    try {
      if (!this.isActive) return;

      logger.debug(`Character drafted event: ${characterId}`);

      // Check if we're in a group chat
      if (!this._isGroupChat()) {
        logger.debug('Not in group chat, skipping profile switch');
        return;
      }

      // Pre-emptively switch profile before generation starts
      await profileSwitcher.switchForCharacter(characterId);
    } catch (error) {
      logger.error(`Failed to handle character drafted for ${characterId}`, error);
    }
  }

  /**
   * Handle chat changed event
   * @private
   */
  _handleChatChanged() {
    try {
      logger.debug('Chat changed event');

      // Reset profile switcher state if needed
      profileSwitcher.reset();
    } catch (error) {
      logger.error('Failed to handle chat changed event', error);
    }
  }

  /**
   * Handle character editor opened event
   * @private
   * @param {string} characterId - Character identifier
   */
  _handleCharacterEditorOpened(characterId) {
    try {
      characterSettingsUI.updateForCharacter(characterId);
    } catch (error) {
      logger.error(`Failed to update UI for character ${characterId}`, error);
    }
  }

  /**
   * Check if current chat is a group chat
   * @private
   * @returns {boolean} True if in group chat
   */
  _isGroupChat() {
    try {
      const context = getContext();
      return context.groupId !== null && context.groupId !== undefined;
    } catch (error) {
      logger.error('Failed to check if in group chat', error);
      return false;
    }
  }

  /**
   * Pause event handling
   */
  pause() {
    this.isActive = false;
    logger.info('Event Handler paused');
  }

  /**
   * Resume event handling
   */
  resume() {
    this.isActive = true;
    logger.info('Event Handler resumed');
  }

  /**
   * Cleanup and remove event listeners
   */
  destroy() {
    try {
      this.eventListeners.forEach(listener => {
        eventSource.removeListener(listener.event, listener.handler);
      });

      this.eventListeners = [];
      this.isActive = false;

      logger.info('Event Handler destroyed');
    } catch (error) {
      logger.error('Failed to destroy Event Handler', error);
    }
  }
}

// Export singleton instance
export const eventHandler = new EventHandler();
