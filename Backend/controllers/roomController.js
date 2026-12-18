const mongoose = require("mongoose");
const Room = require("../models/Room");

// POST /api/rooms - Create a room
exports.createRoom = async (req, res, next) => {
  try {
    const {
      roomNumber,
      roomType,
      pricePerNight,
      capacity,
      amenities,
      status
    } = req.body;

    const room = await Room.create({
      roomNumber,
      roomType,
      pricePerNight,
      capacity,
      amenities,
      status
    });

    res.status(201).json({
      message: "Room created successfully",
      data: room
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/rooms - Get all rooms
exports.getAllRooms = async (req, res, next) => {
  try {
    const rooms = await Room.find().sort({ createdAt: -1 });
    res.status(200).json({
      count: rooms.length,
      data: rooms
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/rooms/:id - Get one room
exports.getRoomById = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid room ID" });
    }

    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    res.status(200).json({ data: room });
  } catch (error) {
    next(error);
  }
};

// PUT /api/rooms/:id - Update a room
exports.updateRoom = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid room ID" });
    }

    const allowedFields = [
      "roomNumber",
      "roomType",
      "pricePerNight",
      "capacity",
      "amenities",
      "status"
    ];

    const updates = {};
    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "Provide at least one valid field to update"
      });
    }

    const room = await Room.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true
    });

    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    res.status(200).json({
      message: "Room updated successfully",
      data: room
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/rooms/:id - Delete a room
exports.deleteRoom = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid room ID" });
    }

    const room = await Room.findByIdAndDelete(req.params.id);

    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    res.status(200).json({
      message: "Room deleted successfully",
      data: room
    });
  } catch (error) {
    next(error);
  }
};
