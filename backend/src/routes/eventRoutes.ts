
import { Router } from "express";
import {
  createEvent,
  getUpcomingEvents,
  searchEvents,
  updateEvent,
  deleteEvent,
  addSeats,
} from "../controllers/eventController";

import {
  authenticateUser,
  authorizeAdmin,
} from "../middleware/authMiddleware";

const router = Router();

// Public routes
router.get("/search", searchEvents);
router.get("/", getUpcomingEvents);

// Admin-only routes
router.post(
  "/",
  authenticateUser,
  authorizeAdmin,
  createEvent
);

router.put(
  "/:id",
  authenticateUser,
  authorizeAdmin,
  updateEvent
);

router.delete(
  "/:id",
  authenticateUser,
  authorizeAdmin,
  deleteEvent
);

router.post(
  "/:id/seats",
  authenticateUser,
  authorizeAdmin,
  addSeats
);

export default router;
