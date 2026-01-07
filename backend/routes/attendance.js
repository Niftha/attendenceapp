const router = require("express").Router();
const {
  markAttendance,
  getSummary
} = require("../controllers/attendanceController");

router.post("/", markAttendance);
router.get("/summary", getSummary);

module.exports = router;
