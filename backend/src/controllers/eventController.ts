
import { Request, Response } from "express";
import mongoose from "mongoose";
import Event from "../models/Event";

// CREATE EVENT
export const createEvent = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const {
      eventCode,
      name,
      venue,
      category,
      date,
      price,
      seatsAvailable,
    } = req.body;

    if (
      !eventCode ||
      !name ||
      !venue ||
      !category ||
      !date ||
      price === undefined ||
      seatsAvailable === undefined
    ) {
      res.status(400).json({
        success: false,
        message: "All event fields are required",
      });
      return;
    }

    if (
      typeof eventCode !== "string" ||
      typeof name !== "string" ||
      typeof venue !== "string" ||
      typeof category !== "string" ||
      typeof price !== "number" ||
      !Number.isFinite(price) ||
      !Number.isInteger(seatsAvailable) ||
      seatsAvailable < 0 ||
      price < 0
    ) {
      res.status(400).json({
        success: false,
        message: "Invalid event details",
      });
      return;
    }

    const eventDate = new Date(date);

    if (Number.isNaN(eventDate.getTime()) || eventDate <= new Date()) {
      res.status(400).json({
        success: false,
        message: "Event date must be in the future",
      });
      return;
    }

    const normalizedCode = eventCode.trim().toUpperCase();

    const existingEvent = await Event.findOne({
      eventCode: normalizedCode,
    });

    if (existingEvent) {
      res.status(409).json({
        success: false,
        message: "Event code already exists",
      });
      return;
    }

    const event = await Event.create({
      eventCode: normalizedCode,
      name: name.trim(),
      venue: venue.trim(),
      category: category.trim(),
      date: eventDate,
      price,
      seatsAvailable,
    });

    res.status(201).json({
      success: true,
      message: "Event created successfully",
      event,
    });
  } catch (error) {
    console.error("Create event error:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// GET UPCOMING EVENTS
export const getUpcomingEvents = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const events = await Event.find({
      date: { $gt: new Date() },
    }).sort({ date: 1 });

    res.status(200).json({
      success: true,
      events,
    });
  } catch (error) {
    console.error("Get events error:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// SEARCH EVENTS
export const searchEvents = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { name, venue, category, startDate, endDate, minPrice, maxPrice } =
      req.query;

    const filters: Record<string, any> = {
      date: { $gt: new Date() },
    };

    if (name) {
      filters.name = {
        $regex: String(name),
        $options: "i",
      };
    }

    if (venue) {
      filters.venue = {
        $regex: String(venue),
        $options: "i",
      };
    }

    if (category) {
      filters.category = {
        $regex: String(category),
        $options: "i",
      };
    }

    if (startDate || endDate) {
      const dateFilter: Record<string, Date> = {};

      if (startDate) {
        const parsedStart = new Date(String(startDate));

        if (Number.isNaN(parsedStart.getTime())) {
          res.status(400).json({
            success: false,
            message: "Invalid start date",
          });
          return;
        }

        dateFilter.$gte = parsedStart;
      }

      if (endDate) {
        const parsedEnd = new Date(String(endDate));

        if (Number.isNaN(parsedEnd.getTime())) {
          res.status(400).json({
            success: false,
            message: "Invalid end date",
          });
          return;
        }

        dateFilter.$lte = parsedEnd;
      }

      filters.date = { ...filters.date, ...dateFilter };
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      const priceFilter: Record<string, number> = {};

      if (minPrice !== undefined) {
        const value = Number(minPrice);

        if (!Number.isFinite(value) || value < 0) {
          res.status(400).json({
            success: false,
            message: "Invalid minimum price",
          });
          return;
        }

        priceFilter.$gte = value;
      }

      if (maxPrice !== undefined) {
        const value = Number(maxPrice);

        if (!Number.isFinite(value) || value < 0) {
          res.status(400).json({
            success: false,
            message: "Invalid maximum price",
          });
          return;
        }

        priceFilter.$lte = value;
      }

      if (
        priceFilter.$gte !== undefined &&
        priceFilter.$lte !== undefined &&
        priceFilter.$gte > priceFilter.$lte
      ) {
        res.status(400).json({
          success: false,
          message: "Minimum price cannot exceed maximum price",
        });
        return;
      }

      filters.price = priceFilter;
    }

    const events = await Event.find(filters).sort({ date: 1 });

    res.status(200).json({
      success: true,
      events,
    });
  } catch (error) {
    console.error("Search events error:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// UPDATE EVENT
export const updateEvent = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const id = req.params.id;

    if (typeof id !== "string" || !mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({
        success: false,
        message: "Invalid event ID",
      });
      return;
    }

    const allowedFields = [
      "name",
      "venue",
      "category",
      "date",
      "price",
      "seatsAvailable",
    ];

    const updates: Record<string, unknown> = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      res.status(400).json({
        success: false,
        message: "No valid fields provided for update",
      });
      return;
    }

    if (
      updates.name !== undefined &&
      (typeof updates.name !== "string" || !updates.name.trim())
    ) {
      res.status(400).json({
        success: false,
        message: "Invalid event name",
      });
      return;
    }

    if (
      updates.venue !== undefined &&
      (typeof updates.venue !== "string" || !updates.venue.trim())
    ) {
      res.status(400).json({
        success: false,
        message: "Invalid venue",
      });
      return;
    }

    if (
      updates.category !== undefined &&
      (typeof updates.category !== "string" || !updates.category.trim())
    ) {
      res.status(400).json({
        success: false,
        message: "Invalid category",
      });
      return;
    }

    if (updates.name !== undefined) {
      updates.name = (updates.name as string).trim();
    }

    if (updates.venue !== undefined) {
      updates.venue = (updates.venue as string).trim();
    }

    if (updates.category !== undefined) {
      updates.category = (updates.category as string).trim();
    }

    if (updates.date !== undefined) {
      const parsedDate = new Date(updates.date as string);

      if (
        Number.isNaN(parsedDate.getTime()) ||
        parsedDate <= new Date()
      ) {
        res.status(400).json({
          success: false,
          message: "Event date must be in the future",
        });
        return;
      }

      updates.date = parsedDate;
    }

    if (
      updates.price !== undefined &&
      (typeof updates.price !== "number" ||
        !Number.isFinite(updates.price) ||
        updates.price < 0)
    ) {
      res.status(400).json({
        success: false,
        message: "Invalid event price",
      });
      return;
    }

    if (
      updates.seatsAvailable !== undefined &&
      (!Number.isInteger(updates.seatsAvailable) ||
        (updates.seatsAvailable as number) < 0)
    ) {
      res.status(400).json({
        success: false,
        message: "Available seats must be a non-negative integer",
      });
      return;
    }

    const event = await Event.findByIdAndUpdate(id, updates, {
      returnDocument: "after",
      runValidators: true,
    });

    if (!event) {
      res.status(404).json({
        success: false,
        message: "Event not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Event updated successfully",
      event,
    });
  } catch (error) {
    console.error("Update event error:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// DELETE EVENT
export const deleteEvent = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const id = req.params.id;

    if (typeof id !== "string" || !mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({
        success: false,
        message: "Invalid event ID",
      });
      return;
    }

    const event = await Event.findByIdAndDelete(id);

    if (!event) {
      res.status(404).json({
        success: false,
        message: "Event not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Event deleted successfully",
    });
  } catch (error) {
    console.error("Delete event error:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// ADD SEATS
export const addSeats = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const id = req.params.id;
    const { seats } = req.body;

    if (typeof id !== "string" || !mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({
        success: false,
        message: "Invalid event ID",
      });
      return;
    }

    if (!Number.isInteger(seats) || seats < 1) {
      res.status(400).json({
        success: false,
        message: "Seats must be a positive integer",
      });
      return;
    }

    const event = await Event.findByIdAndUpdate(
      id,
      { $inc: { seatsAvailable: seats } },
      { returnDocument: "after", runValidators: true }
    );

    if (!event) {
      res.status(404).json({
        success: false,
        message: "Event not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Seats added successfully",
      event,
    });
  } catch (error) {
    console.error("Add seats error:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
