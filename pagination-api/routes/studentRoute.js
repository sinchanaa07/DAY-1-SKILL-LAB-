const express = require("express");
const router = express.Router();

const Student = require("../models/studentModel");

// ---------------- OFFSET PAGINATION ----------------

router.get("/offset", async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 5;
    const skip = (page - 1) * limit;

    const students = await Student.find()
      .skip(skip)
      .limit(limit);

    const total = await Student.countDocuments();

    res.json({
      page,
      limit,
      total,
      students,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------------- CURSOR PAGINATION ----------------

router.get("/cursor", async (req, res) => {
  try {
    const limit = 5;
    const cursor = req.query.cursor;

    let query = {};

    if (cursor) {
      query = {
        _id: { $gt: cursor },
      };
    }

    const students = await Student.find(query)
      .sort({ _id: 1 })
      .limit(limit);

    const nextCursor =
      students.length > 0
        ? students[students.length - 1]._id
        : null;

    res.json({
      students,
      nextCursor,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Export Router
module.exports = router;