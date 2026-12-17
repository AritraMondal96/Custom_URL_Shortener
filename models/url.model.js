const mongoose = require('mongoose');

const urlSchema = new mongoose.Schema(
  {
    shortId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    redirectURL: {
      type: String,
      required: true,
      trim: true,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },

    visitHistory: [
      {
        visitedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],

    expiresAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

// Automatically delete expired URLs
urlSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

// Virtual property for total clicks
urlSchema.virtual('totalClicks').get(function () {
  return this.visitHistory.length;
});

urlSchema.set('toJSON', { virtuals: true });
urlSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Url', urlSchema);
