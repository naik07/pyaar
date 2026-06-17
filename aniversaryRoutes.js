const express = require("express");
const router = express.Router();

const Anniversary = require("../models/Anniversary");


// ======================
// Create Anniversary
// ======================
router.post("/", async (req, res) => {

  try {

    const anniversary = await Anniversary.create({
      date: req.body.date,
      note: req.body.note
    });

    res.status(201).json({
      message: "Anniversary Added ❤️",
      anniversary
    });

  } catch (error) {

    res.status(500).json({
      message: "Server Error",
      error: error.message
    });

  }

});


// ======================
// Get All Anniversaries
// ======================
router.get("/", async (req, res) => {

  try {

    const anniversaries =
      await Anniversary.find().sort({
        date: 1
      });

    res.json(anniversaries);

  } catch (error) {

    res.status(500).json({
      message: "Server Error",
      error: error.message
    });

  }

});


// ======================
// Get Single Anniversary
// ======================
router.get("/:id", async (req, res) => {

  try {

    const anniversary =
      await Anniversary.findById(
        req.params.id
      );

    if (!anniversary) {

      return res.status(404).json({
        message: "Anniversary Not Found"
      });

    }

    res.json(anniversary);

  } catch (error) {

    res.status(500).json({
      message: "Server Error",
      error: error.message
    });

  }

});


// ======================
// Update Anniversary
// ======================
router.put("/:id", async (req, res) => {

  try {

    const updatedAnniversary =
      await Anniversary.findByIdAndUpdate(
        req.params.id,
        {
          date: req.body.date,
          note: req.body.note
        },
        {
          new: true
        }
      );

    if (!updatedAnniversary) {

      return res.status(404).json({
        message: "Anniversary Not Found"
      });

    }

    res.json({
      message: "Anniversary Updated ❤️",
      anniversary: updatedAnniversary
    });

  } catch (error) {

    res.status(500).json({
      message: "Server Error",
      error: error.message
    });

  }

});


// ======================
// Delete Anniversary
// ======================
router.delete("/:id", async (req, res) => {

  try {

    const deletedAnniversary =
      await Anniversary.findByIdAndDelete(
        req.params.id
      );

    if (!deletedAnniversary) {

      return res.status(404).json({
        message: "Anniversary Not Found"
      });

    }

    res.json({
      message: "Anniversary Deleted 🗑️"
    });

  } catch (error) {

    res.status(500).json({
      message: "Server Error",
      error: error.message
    });

  }

});

module.exports = router;