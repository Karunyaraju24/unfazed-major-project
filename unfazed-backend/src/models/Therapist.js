const mongoose = require("mongoose");

const therapistSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    password_hash: {
      type: String,
      required: true
    },

    name: {
      type: String,
      required: true,
      trim: true
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    bio: {
      type: String,
      default: ""
    },

    specializations: {
      type: [String],
      default: []
    },

    languages: {
      type: [String],
      default: []
    },

    // THERAPIST AVAILABILITY

    availability: [
      {
        date: {
          type: String,
          required: true
        },

        times: {
          type: [String],
          default: []
        }
      }
    ]
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "Therapist",
  therapistSchema
);