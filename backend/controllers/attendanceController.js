// controllers/attendanceController.js
import Attendance from "../models/Attendance.js";

export const markAttendance = async (req, res) => {
  try {
    const { userId, action, date, time } = req.body;
    // date = YYYY-MM-DD
    // time = HH:mm

    const dateTime = new Date(`${date}T${time}`);

    let attendance = await Attendance.findOne({ userId });
    if (!attendance) attendance = new Attendance({ userId, records: [] });

    let record = attendance.records.find((r) => r.date === date);
    if (!record) {
      record = { date, sessions: [] };
      attendance.records.push(record);
    }

    const sessions = record.sessions;
    const lastSession = sessions[sessions.length - 1];

    if (action === "in") {
      sessions.push({ inTime: dateTime });
    }

    if (action === "out") {
      if (!lastSession || lastSession.outTime) {
        return res.status(400).json({ message: "Invalid Check Out" });
      }
      lastSession.outTime = dateTime;
    }

    // 🧮 total work calculation
    let total = 0;
    sessions.forEach((s) => {
      if (s.inTime && s.outTime) {
        total += Math.floor((s.outTime - s.inTime) / 60000);
      }
    });
    record.totalWorkMinutes = total;

    await attendance.save();
    res.json(attendance);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
