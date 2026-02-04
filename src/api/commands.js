/**
 * Wrapper for executing SillyTavern slash commands
 * @module api/commands
 */

import { logger } from '../utils/logger.js';
import { extension_settings } from '../../../../../extensions.js';
import { eventSource, event_types } from '../../../../../../script.js';
import { executeSlashCommands } from '/scripts/slash-commands.js';

/**
 * Command execution wrapper for ST slash commands
 */
export class CommandAPI {
  /**
   * Execute a slash command
   * @async
   * @param {string} command - Command string to execute (without leading slash)
   * @param {Object} [options] - Execution options
   * @param {boolean} [options.quiet=false] - Suppress command output
   * @returns {Promise<*>} Command execution result
   * @throws {Error} If command execution fails
   */
  async execute(command, options = {}) {
    const { quiet = false } = options;

    try {
      logger.debug(`Executing command: /${command}`, { quiet });

      const result = await executeSlashCommands(`/${command}`, quiet);

      logger.debug(`Command executed: /${command}`, result);
      return result;
    } catch (error) {
      logger.error(`Command execution failed: /${command}`, error);
      throw new Error(`Failed to execute command: ${error.message}`);
    }
  }

  /**
   * Switch to a connection profile using native apply when available,
   * and fall back to /profile command.
   * @async
   * @param {string} profileIdOrName - Profile id or name to switch to
   * @returns {Promise<boolean>} True if switch successful
   */
  async switchProfile(profileIdOrName) {
    try {
      if (!profileIdOrName || typeof profileIdOrName !== 'string') {
        throw new Error('Invalid profile id');
      }

      const profiles = extension_settings?.connectionManager?.profiles || [];
      const profile =
        profiles.find(p => p.id === profileIdOrName) ||
        profiles.find(p => p.name === profileIdOrName) ||
        null;
      const profileId = profile?.id || null;
      const profileRef = profile?.name || profileIdOrName;

      logger.info(`Switching to profile: ${profileRef}`);

      // Try native UI apply pipeline first
      const profilesSelect = document?.getElementById?.('connection_profiles');
      if (profilesSelect && profileId) {
        const options = Array.from(profilesSelect.options);
        const index = options.findIndex(o => o.value === profileId);
        if (index !== -1) {
          logger.info('Applying profile via native UI pipeline', { profileId, profileRef });
          let awaitPromise = null;
          if (eventSource?.once) {
            awaitPromise = new Promise(resolve =>
              eventSource.once(event_types.CONNECTION_PROFILE_LOADED, resolve),
            );
          }

          profilesSelect.selectedIndex = index;
          profilesSelect.dispatchEvent(new Event('change'));

          if (awaitPromise) {
            await awaitPromise;
          }

          logger.info(`Successfully switched to profile: ${profileRef}`);
          return true;
        }
      }

      // Fallback to slash command
      logger.info('Applying profile via /profile fallback', { profileRef });
      await this.execute(`profile ${profileRef}`, { quiet: true });

      logger.info(`Successfully switched to profile: ${profileRef}`);
      return true;
    } catch (error) {
      logger.error(`Failed to switch to profile: ${profileIdOrName}`, error);
      return false;
    }
  }

  /**
   * Get current active profile
   * @async
   * @returns {Promise<string|null>} Current profile id or null
   */
  async getCurrentProfile() {
    try {
      // Get current profile from ST's extension settings
      const currentProfile = extension_settings?.connectionManager?.selectedProfile || null;
      logger.debug('Retrieved current profile', currentProfile);
      return currentProfile;
    } catch (error) {
      logger.error('Failed to get current profile', error);
      return null;
    }
  }

  /**
   * Execute multiple commands in sequence
   * @async
   * @param {Array<string>} commands - Array of commands to execute
   * @param {Object} [options] - Execution options
   * @returns {Promise<Array<*>>} Array of command results
   */
  async executeSequence(commands, options = {}) {
    const results = [];

    for (const command of commands) {
      try {
        const result = await this.execute(command, options);
        results.push({ command, success: true, result });
      } catch (error) {
        logger.error(`Command in sequence failed: ${command}`, error);
        results.push({ command, success: false, error: error.message });
      }
    }

    return results;
  }
}

// Export singleton instance
export const commandAPI = new CommandAPI();
