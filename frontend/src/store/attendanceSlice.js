// store/attendanceSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const markAttendance = createAsyncThunk(
  "attendance/mark",
  async ({ userId, action, date, time }) => {
    const res = await axios.post("http://localhost:8800/api/attendance/mark", {
      userId,
      action,
      date,
      time,
    });
    return res.data;
  },
);

const slice = createSlice({
  name: "attendance",
  initialState: { data: null, loading: false },
  extraReducers: (b) => {
    b.addCase(markAttendance.pending, (s) => {
      s.loading = true;
    })
      .addCase(markAttendance.fulfilled, (s, a) => {
        s.loading = false;
        s.data = a.payload;
      })
      .addCase(markAttendance.rejected, (s) => {
        s.loading = false;
      });
  },
});

export default slice.reducer;
