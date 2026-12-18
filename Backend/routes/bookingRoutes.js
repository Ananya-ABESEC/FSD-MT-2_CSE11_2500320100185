
const express = require("express");
const router = express.Router();

const {
  createBooking,
  getAllBookings,
  getBookingById,
  getBookingsByCustomer,
  cancelBooking
} = require("../controllers/bookingController");

// Create a booking
router.post("/", createBooking);

// Get all bookings
router.get("/", getAllBookings);

// Get booking by ID
router.get("/:id", getBookingById);

// Get bookings by customer ID
router.get("/customer/:customerId", getBookingsByCustomer);

// Cancel a booking
router.put("/:id/cancel", cancelBooking);

module.exports = router;
