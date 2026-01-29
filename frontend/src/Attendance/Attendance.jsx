// components/Attendance.jsx
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { markAttendance } from "../store/attendanceSlice";

export default function Attendance() {
  const dispatch = useDispatch();
  const { data, loading } = useSelector((s) => s.attendance);

  const userId = "LOGGED_IN_USER_ID";

  const [inModal, setInModal] = useState(false);
  const [outModal, setOutModal] = useState(false);

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const submit = (action) => {
    setDate("");
    setTime("");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Attendance</h2>

      <button onClick={() => setInModal(true)}>Check In</button>
      <button onClick={() => setOutModal(true)} style={{ marginLeft: 10 }}>
        Check Out
      </button>

      {/* ===== CHECK IN MODAL ===== */}
      {inModal && (
        <Modal title="Check In">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />

          <button disabled={loading} onClick={() => submit("in")}>
            Confirm Check In
          </button>
          <button onClick={() => setInModal(false)}>Cancel</button>
        </Modal>
      )}

      {/* ===== CHECK OUT MODAL ===== */}
      {outModal && (
        <Modal title="Check Out">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />

          <button disabled={loading} onClick={() => submit("out")}>
            Confirm Check Out
          </button>
          <button onClick={() => setOutModal(false)}>Cancel</button>
        </Modal>
      )}

      {/* ===== TABLE ===== */}
      {data?.records?.length > 0 && (
        <table border="1" cellPadding="8" style={{ marginTop: 20 }}>
          <thead>
            <tr>
              <th>Date</th>
              <th>Sessions</th>
              <th>Total Work</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {data.records.map((r, i) => (
              <tr key={i}>
                <td>{r.date}</td>
                <td>
                  {r.sessions.map((s, idx) => (
                    <div key={idx}>
                      {new Date(s.inTime).toLocaleTimeString()} →{" "}
                      {s.outTime
                        ? new Date(s.outTime).toLocaleTimeString()
                        : "--"}
                    </div>
                  ))}
                </td>
                <td>
                  {Math.floor(r.totalWorkMinutes / 60)}h{" "}
                  {r.totalWorkMinutes % 60}m
                </td>
                <td>{r.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

/* ===== MODAL ===== */
function Modal({ title, children }) {
  return (
    <div style={overlay}>
      <div style={box}>
        <h3>{title}</h3>
        {children}
      </div>
    </div>
  );
}

const overlay = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.4)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const box = {
  background: "#fff",
  padding: 20,
  width: 300,
  borderRadius: 8,
};
