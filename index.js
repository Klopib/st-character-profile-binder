/**
 * Character Profile Binder Extension for SillyTavern
 * Main entry point
 *
 * @author Klopib
 * @version 0.1.0
 * @license MIT
 */

import { logger } from './src/utils/logger.js';
import { storage } from './src/utils/storage.js';
import { eventHandler } from './src/core/EventHandler.js';
import { profileSwitcher } from './src/core/ProfileSwitcher.js';
import { characterSettingsUI } from './src/ui/CharacterSettings.js';
import { statusIndicator } from './src/ui/StatusIndicator.js';

/**
 * Extension metadata
 */
const EXTENSION_INFO = {
  name: 'Character Profile Binder',
  version: '0.1.1',
  author: 'Klopib',
};

/**
 * Extension initialization state
 */
let isInitialized = false;

/**
 * Initialize the extension
 * @async
 */
async function initialize() {
  try {
    if (isInitialized) {
      logger.warn('Extension already initialized');
      return;
    }

    logger.info(`Initializing ${EXTENSION_INFO.name} v${EXTENSION_INFO.version}`);

    // Initialize storage
    // Storage is initialized in constructor, just verify
    logger.info('Storage initialized');

    // Initialize core components
    await profileSwitcher.initialize();

    // Initialize UI components
    await characterSettingsUI.initialize();
    statusIndicator.initialize();

    // Initialize event handling (should be last)
    eventHandler.initialize();

    isInitialized = true;
    logger.info(`${EXTENSION_INFO.name} initialized successfully`);

    // Show initialization message to user
    // TODO: Use ST notification system
    logger.info(`${EXTENSION_INFO.name} loaded`);
  } catch (error) {
    logger.error('Failed to initialize extension', error);
    // TODO: Show error to user via ST notification
    logger.error('Failed to load Character Profile Binder extension', error);
  }
}

/**
 * Cleanup and shutdown the extension
 */
function shutdown() {
  try {
    logger.info('Shutting down extension');

    eventHandler.destroy();
    characterSettingsUI.destroy();
    statusIndicator.destroy();

    isInitialized = false;
    logger.info('Extension shutdown complete');
  } catch (error) {
    logger.error('Error during extension shutdown', error);
  }
}

/**
 * Get extension info
 * @returns {Object} Extension metadata
 */
function getExtensionInfo() {
  return { ...EXTENSION_INFO };
}

/**
 * SillyTavern extension registration
 * This is called by ST when the extension is loaded
 */
jQuery(async () => {
  try {
    // Wait for ST to be fully loaded
    // TODO: Check for ST ready state if needed

    await initialize();
  } catch (error) {
    console.error('Character Profile Binder: Critical initialization error', error);
  }
});

// Export public API
export { initialize, shutdown, getExtensionInfo, logger, storage, profileSwitcher };
