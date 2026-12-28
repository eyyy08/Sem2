const express = require("express");
const router = express.Router();
const venue_controller = require("../controllers/venue_controller");

router.get("/", venue_controller.allVenues);
router.get("/:id", venue_controller.getVenueById);
router.post("/", venue_controller.createVenue);
router.put("/:id", venue_controller.updateVenue);
router.delete("/:id", venue_controller.deleteVenue);

module.exports = router;
