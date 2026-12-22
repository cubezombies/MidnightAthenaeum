'use strict';

/**
 * Checks for ids that arrive from the renderer over IPC and end up in a file
 * path or a URL. Book ids come from parse-core's hashId(): 16 lowercase hex
 * characters. Open Library cover ids (`cover_i`) are positive integers.
 */

function isBookId(value) {
  return typeof value === 'string' && /^[0-9a-f]{16}$/.test(value);
}

function isCoverId(value) {
  return Number.isSafeInteger(value) ? value > 0 : typeof value === 'string' && /^[1-9]\d{0,15}$/.test(value);
}

module.exports = { isBookId, isCoverId };
