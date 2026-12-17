
const Url = require('../models/url.model');
const generateShortId = require('../utils/generateShortId');

// Generate a unique random Short ID
async function createUniqueId() {
  for (let attempt = 0; attempt < 5; attempt++) {
    const candidate = generateShortId();

    const existingUrl = await Url.exists({ shortId: candidate });

    if (!existingUrl) {
      return candidate;
    }
  }

  throw new Error(
    'Could not generate a unique short ID. Please try again.'
  );
}

// Create a new short URL
async function createUrl({
  redirectURL,
  userId,
  customAlias,
  expiresAt
}) {
  let shortId;

  if (customAlias) {
    shortId = customAlias.trim();

    const existingUrl = await Url.exists({ shortId });

    if (existingUrl) {
      const error = new Error('This custom alias is already taken.');
      error.statusCode = 409;
      throw error;
    }
  } else {
    shortId = await createUniqueId();
  }

  return Url.create({
    shortId,
    redirectURL: redirectURL.trim(),
    user: userId,
    expiresAt: expiresAt || null
  });
}

module.exports = { createUrl };
