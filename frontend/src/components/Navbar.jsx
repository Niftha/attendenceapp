import { Link } from "react-router-dom";

export default function Navbar() {
  return (

<nav className="w-full bg-blue-600">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <span className="font-bold text-lg text-white">
          Attendance System
        </span>

        <div className="space-x-6">
          <Link to="/" className="text-white hover:text-blue-200">
            Home
          </Link>
          <Link to="/students" className="text-white hover:text-blue-200">
            Students
          </Link>
          <Link to="/attendance" className="text-white hover:text-blue-200">
            Attendance
          </Link>
          <Link to="/summary" className="text-white hover:text-blue-200">
            Summary
          </Link>
        </div>
      </div>
    </nav>
  );
}
