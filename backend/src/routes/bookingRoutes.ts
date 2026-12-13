
import { Router } from "express";

import {
  createBooking,
  getMyBookings,
  cancelBooking,
} from "../controllers/bookingController";

import { authenticateUser } from "../middleware/authMiddleware";

const router = Router();

// Book tickets
router.post("/", authenticateUser, createBooking);

// Get logged-in user's bookings
router.get("/my-bookings", authenticateUser, getMyBookings);

// Cancel a booking
router.patch("/:id/cancel", authenticateUser, cancelBooking);

export default router;
