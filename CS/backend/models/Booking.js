const { Schema, model } = require("mongoose");

const bookingSchema = new Schema({
  event: {
    type: Schema.Types.ObjectId,
    ref: "Event",
    required: true,
  },
  user: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  tickets: {
    type: Number,
    required: true,
    min: 1,
    max: 10,
  },
});

module.exports = model("Booking", bookingSchema);
