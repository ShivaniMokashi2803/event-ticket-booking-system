
import { Request, Response } from "express";
import mongoose from "mongoose";
import Event from "../models/Event";
import Booking from "../models/Booking";

interface AuthRequest extends Request {
  user?: {
    userId: string;
    role: "user" | "admin";
  };
}

// BOOK TICKETS
export const createBooking = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { eventId, quantity } = req.body;

    if (!eventId || quantity === undefined) {
      res.status(400).json({
        success: false,
        message: "Event ID and quantity are required",
      });
      return;
    }

    if (
      typeof eventId !== "string" ||
      !mongoose.Types.ObjectId.isValid(eventId)
    ) {
      res.status(400).json({
        success: false,
        message: "Invalid event ID",
      });
      return;
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
      res.status(400).json({
        success: false,
        message: "Quantity must be a positive integer",
      });
      return;
    }

    const event = await Event.findOneAndUpdate(
      {
        _id: eventId,
        date: { $gt: new Date() },
        seatsAvailable: { $gte: quantity },
      },
      {
        $inc: { seatsAvailable: -quantity },
      },
      {
        returnDocument: "after",
        runValidators: true,
      }
    );

    if (!event) {
      const existingEvent = await Event.findById(eventId);

      if (!existingEvent) {
        res.status(404).json({
          success: false,
          message: "Event not found",
        });
        return;
      }

      if (existingEvent.date <= new Date()) {
        res.status(400).json({
          success: false,
          message: "Cannot book tickets for a past event",
        });
        return;
      }

      res.status(400).json({
        success: false,
        message: "Not enough seats available",
      });
      return;
    }

    const totalPrice = event.price * quantity;

    const booking = await Booking.create({
      user: req.user!.userId,
      event: event._id,
      eventName: event.name,
      eventVenue: event.venue,
      eventDate: event.date,
      quantity,
      ticketPrice: event.price,
      totalPrice,
      status: "confirmed",
    });

    res.status(201).json({
      success: true,
      message: "Tickets booked successfully",
      booking,
    });
  } catch (error) {
    console.error("Create booking error:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// GET MY BOOKINGS
export const getMyBookings = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const bookings = await Booking.find({
      user: req.user!.userId,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      bookings,
    });
  } catch (error) {
    console.error("Get bookings error:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// CANCEL BOOKING
export const cancelBooking = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const id = req.params.id;

    if (typeof id !== "string" || !mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({
        success: false,
        message: "Invalid booking ID",
      });
      return;
    }

    const booking = await Booking.findById(id);

    if (!booking) {
      res.status(404).json({
        success: false,
        message: "Booking not found",
      });
      return;
    }

    if (booking.user.toString() !== req.user!.userId) {
      res.status(403).json({
        success: false,
        message: "You are not authorized to cancel this booking",
      });
      return;
    }

    if (booking.status === "cancelled") {
      res.status(400).json({
        success: false,
        message: "Booking is already cancelled",
      });
      return;
    }

    if (booking.eventDate <= new Date()) {
      res.status(400).json({
        success: false,
        message: "Cannot cancel booking after the event has started",
      });
      return;
    }

    // Atomically change status to prevent duplicate cancellations.
    const cancelledBooking = await Booking.findOneAndUpdate(
      {
        _id: id,
        user: req.user!.userId,
        status: "confirmed",
        eventDate: { $gt: new Date() },
      },
      {
        $set: { status: "cancelled" },
      },
      {
        returnDocument: "after",
      }
    );

    if (!cancelledBooking) {
      res.status(400).json({
        success: false,
        message: "Booking could not be cancelled",
      });
      return;
    }

    // Restore the seats only after successful cancellation.
    await Event.findByIdAndUpdate(
      booking.event,
      {
        $inc: { seatsAvailable: booking.quantity },
      }
    );

    res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
      booking: cancelledBooking,
    });
  } catch (error) {
    console.error("Cancel booking error:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
