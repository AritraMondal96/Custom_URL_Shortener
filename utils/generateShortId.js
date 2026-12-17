const crypto = require('crypto');

function generateShortId(length = 7) {
  return crypto.randomBytes(8).toString('base64url').replace(/[-_]/g, '').slice(0, length);
}

module.exports = generateShortId;
