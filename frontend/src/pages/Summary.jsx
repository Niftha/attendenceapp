import { useEffect, useState } from "react";
import { getSummary } from "../services/api";

export default function Summary() {
  const [summary, setSummary] = useState({});

  useEffect(() => {
    getSummary().then(res => setSummary(res.data));
  }, []);

  return (
    <div className="bg-white p-4 md:p-6 rounded shadow w-full overflow-x-auto">
      <h2 className="text-lg font-bold mb-3">Attendance Summary</h2>
      {Object.keys(summary).length === 0 && <p className="text-gray-500">No data yet</p>}
      <div className="space-y-1">
        {Object.entries(summary).map(([name, data]) => {
          const percent = ((data.present / data.total) * 100).toFixed(1);
          return <p key={name}>{name}: {percent}%</p>;
        })}
      </div>
    </div>
  );
}
