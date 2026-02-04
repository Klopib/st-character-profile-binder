/* eslint-disable no-console */
/**
 * Structured logging utility for Character Profile Binder extension
 * Provides consistent, prefixed logging with different severity levels
 * @module utils/logger
 */

const LOG_PREFIX = '[CharProfileBinder]';

/**
 * Log levels for filtering and categorization
 * @enum {string}
 */
export const LogLevel = {
  DEBUG: 'DEBUG',
  INFO: 'INFO',
  WARN: 'WARN',
  ERROR: 'ERROR',
};

/**
 * Logger class for structured logging
 */
class Logger {
  /**
   * @param {boolean} debugMode - Enable debug logging
   */
  constructor(debugMode = false) {
    this.debugMode = debugMode;
  }

  /**
   * Format log message with timestamp and level
   * @private
   * @param {LogLevel} level - Log level
   * @param {string} message - Log message
   * @returns {string} Formatted log message
   */
  _format(level, message) {
    const timestamp = new Date().toISOString();
    return `${LOG_PREFIX} [${timestamp}] [${level}] ${message}`;
  }

  /**
   * Log debug message (only in debug mode)
   * @param {string} message - Debug message
   * @param {*} [data] - Optional data to log
   */
  debug(message, data) {
    if (!this.debugMode) return;
    console.log(this._format(LogLevel.DEBUG, message), data || '');
  }

  /**
   * Log info message
   * @param {string} message - Info message
   * @param {*} [data] - Optional data to log
   */
  info(message, data) {
    console.log(this._format(LogLevel.INFO, message), data || '');
  }

  /**
   * Log warning message
   * @param {string} message - Warning message
   * @param {*} [data] - Optional data to log
   */
  warn(message, data) {
    console.warn(this._format(LogLevel.WARN, message), data || '');
  }

  /**
   * Log error message
   * @param {string} message - Error message
   * @param {Error|*} [error] - Optional error object or data
   */
  error(message, error) {
    console.error(this._format(LogLevel.ERROR, message), error || '');
  }

  /**
   * Enable or disable debug mode
   * @param {boolean} enabled - Debug mode state
   */
  setDebugMode(enabled) {
    this.debugMode = enabled;
    this.info(`Debug mode ${enabled ? 'enabled' : 'disabled'}`);
  }
}

// Export singleton instance
export const logger = new Logger(false);
