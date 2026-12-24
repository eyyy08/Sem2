const express = require("express");
const router = express.Router();
const venueController = require("../controllers/venue_controller");

router.get("/", venueController.allVenues);
router.get("/:id", venueController.getVenueById);
router.post("/", venueController.createVenue);
router.put("/:id", venueController.updateVenue);
router.delete("/:id", venueController.deleteVenue);

module.exports = router;