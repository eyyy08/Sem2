const Event = require("../models/Event");
const Venue = require("../models/Venue");

exports.allEvents = async (req, res) => {
  try {
    const { category, venue, from, to } = req.query;
    const requestQuery = {};
    if (category !== undefined) requestQuery.category = category;
    if (venue !== undefined) requestQuery.venue = venue;
    if (from !== undefined || to !== undefined) {
      requestQuery.date = {};
      if (from !== undefined) requestQuery.date.$gte = from;
      if (to !== undefined) requestQuery.date.$lte = to;
    }
    const events = await Event.find(requestQuery).populate("venue");
    res.json(events);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate("venue");
    if (!event) {
      return res.status(404).json({ error: "Event not found" });
    }
    res.json(event);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.createEvent = async (req, res) => {
  try {
    const venue = await Venue.findById(req.body.venue);
    if (!venue) {
      return res.status(404).json({ error: "Venue not found" });
    }
    const event = await Event.create(req.body);
    res.status(201).json(event);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.updateEvent = async (req, res) => {
  try {
    if (req.body.venue) {
      const venue = await Venue.findById(req.body.venue);
      if (!venue) {
        return res.status(404).json({ error: "Venue not found" });
      }
    }
    const event = await Event.findByIdAndUpdate(req.params.id, req.body, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!event) {
      return res.status(404).json({ error: "Event not found" });
    }
    res.json(event);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.deleteEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) {
      return res.status(404).json({ error: "Event not found" });
    }
    res.json({ message: "Event deleted", event });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
