import { useEffect, useState } from "react";
import { getStudents, markAttendance } from "../services/api";

export default function Attendance() {
  const [students, setStudents] = useState([]);
  const [date, setDate] = useState("");

  useEffect(() => {
    getStudents().then(res => setStudents(res.data));
  }, []);

  const submitAttendance = async () => {
    const records = students.map(s => ({
      student: s,
      date,
      status: document.getElementById(s._id).checked ? "Present" : "Absent"
    }));
    await markAttendance(records);
    alert("Attendance saved");
  };

  return (
    <div className="bg-white p-4 md:p-6 rounded shadow w-full overflow-x-auto">
      <h2 className="text-lg font-bold mb-3">Mark Attendance</h2>
      <input
        type="date"
        className="border p-2 w-full mb-3"
        value={date}
        onChange={e => setDate(e.target.value)}
      />
      <div className="space-y-2">
        {students.map(s => (
          <div key={s._id} className="flex justify-between items-center">
            <span>{s.name}</span>
            <input type="checkbox" id={s._id} />
          </div>
        ))}
      </div>
      <button
        className="bg-green-500 text-white w-full py-2 mt-3 rounded"
        onClick={submitAttendance}
      >
        Save Attendance
      </button>
    </div>
  );
}

