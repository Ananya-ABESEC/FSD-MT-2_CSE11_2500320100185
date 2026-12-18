
const mongoose = require("mongoose");
const Booking = require("../models/Booking");
const Customer = require("../models/Customer");
const Room = require("../models/Room");

// 1. Create a new booking
exports.createBooking = async (req, res) => {
  try {
    const {
      customerId,
      roomId,
      checkInDate,
      checkOutDate,
      numberOfGuests,
      totalAmount
    } = req.body;

    // Check customer ID
    if (!mongoose.Types.ObjectId.isValid(customerId)) {
      return res.status(400).json({
        message: "Invalid customer ID"
      });
    }

    // Check room ID
    if (!mongoose.Types.ObjectId.isValid(roomId)) {
      return res.status(400).json({
        message: "Invalid room ID"
      });
    }

    // Check whether customer exists
    const customer = await Customer.findById(customerId);

    if (!customer) {
      return res.status(404).json({
        message: "Customer not found"
      });
    }

    // Check whether room exists
    const room = await Room.findById(roomId);

    if (!room) {
      return res.status(404).json({
        message: "Room not found"
      });
    }

    // Validate booking dates
    if (
      !checkInDate ||
      !checkOutDate ||
      new Date(checkOutDate) <= new Date(checkInDate)
    ) {
      return res.status(400).json({
        message: "Check-out date must be after check-in date"
      });
    }

    // Create booking
    const booking = await Booking.create({
      customerId,
      roomId,
      checkInDate,
      checkOutDate,
      numberOfGuests,
      totalAmount
    });

    res.status(201).json({
      message: "Booking created successfully",
      data: booking
    });

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};


// 2. Get all bookings
exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("customerId")
      .populate("roomId");

    res.status(200).json({
      count: bookings.length,
      data: bookings
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// 3. Get booking by ID
exports.getBookingById = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid booking ID"
      });
    }

    const booking = await Booking.findById(req.params.id)
      .populate("customerId")
      .populate("roomId");

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found"
      });
    }

    res.status(200).json({
      data: booking
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// 4. Get bookings by customer ID
exports.getBookingsByCustomer = async (req, res) => {
  try {
    const { customerId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(customerId)) {
      return res.status(400).json({
        message: "Invalid customer ID"
      });
    }

    const bookings = await Booking.find({ customerId })
      .populate("customerId")
      .populate("roomId");

    res.status(200).json({
      count: bookings.length,
      data: bookings
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// 5. Cancel a booking
exports.cancelBooking = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid booking ID"
      });
    }

    const booking = await Booking.findById(id);

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found"
      });
    }

    if (booking.bookingStatus === "Cancelled") {
      return res.status(400).json({
        message: "Booking is already cancelled"
      });
    }

    booking.bookingStatus = "Cancelled";
    await booking.save();

    res.status(200).json({
      message: "Booking cancelled successfully",
      data: booking
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
