const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema(
  {
    roomNumber: {
      type: String,
      required: [true, "Room number is required"],
      unique: true,
      trim: true
    },
    roomType: {
      type: String,
      required: [true, "Room type is required"],
      enum: {
        values: ["Single", "Double", "Deluxe"],
        message: "Room type must be Single, Double, or Deluxe"
      }
    },
    pricePerNight: {
      type: Number,
      required: [true, "Price per night is required"],
      min: [0, "Price cannot be negative"]
    },
    capacity: {
      type: Number,
      required: [true, "Room capacity is required"],
      min: [1, "Capacity must be at least 1"],
      validate: {
        validator: Number.isInteger,
        message: "Capacity must be a whole number"
      }
    },
    amenities: {
      type: [String],
      default: [],
      validate: {
        validator: (items) => items.every((item) => item.trim().length > 0),
        message: "Amenities cannot contain empty values"
      }
    },
    status: {
      type: String,
      enum: {
        values: ["Available", "Maintenance"],
        message: "Status must be Available or Maintenance"
      },
      default: "Available"
    }
  },
  {
    timestamps: { createdAt: true, updatedAt: false }
  }
);

module.exports = mongoose.model("Room", roomSchema);
