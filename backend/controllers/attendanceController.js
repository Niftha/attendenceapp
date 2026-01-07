const Attendance = require("../models/Attendance");

// Mark attendance (array of { student, date, status })
exports.markAttendance = async (req, res) => {
  try {
    await Attendance.insertMany(req.body);
    res.json({ message: "Attendance saved successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get attendance summary per student
exports.getSummary = async (req, res) => {
  try {
    const records = await Attendance.find().populate("student");
    const summary = {};

    records.forEach((r) => {
      if (!summary[r.student.name]) {
        summary[r.student.name] = { present: 0, total: 0 };
      }
      summary[r.student.name].total++;
      if (r.status === "Present") summary[r.student.name].present++;
    });

    res.json(summary);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
