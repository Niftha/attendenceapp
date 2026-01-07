import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="w-full">
      
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl p-10 mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          Web-Based Attendance Tracking System
        </h1>
        <p className="text-lg text-blue-100 max-w-2xl">
          A simple and efficient system to manage students, track daily attendance,
          and view attendance summaries.
        </p>
      </div>

     
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition">
          <h2 className="text-xl font-semibold mb-2">👩‍🎓 Student Management</h2>
          <p className="text-gray-600 mb-4">
            Add, view, and manage students easily with a clean interface.
          </p>
          <Link
            to="/students"
            className="text-blue-600 font-medium hover:underline"
          >
            Manage Students →
          </Link>
        </div>

        
        <div className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition">
          <h2 className="text-xl font-semibold mb-2">📝 Mark Attendance</h2>
          <p className="text-gray-600 mb-4">
            Select a date and mark students as present or absent quickly.
          </p>
          <Link
            to="/attendance"
            className="text-blue-600 font-medium hover:underline"
          >
            Mark Attendance →
          </Link>
        </div>

        
        <div className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition">
          <h2 className="text-xl font-semibold mb-2">📊 Attendance Summary</h2>
          <p className="text-gray-600 mb-4">
            View attendance percentages and overall performance at a glance.
          </p>
          <Link
            to="/summary"
            className="text-blue-600 font-medium hover:underline"
          >
            View Summary →
          </Link>
        </div>
      </div>
    </div>
  );
}
