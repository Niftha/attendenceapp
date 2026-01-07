/*import { useEffect, useState } from "react";
import { getStudents, addStudent } from "../services/api";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [studentId, setStudentId] = useState("");

  const loadStudents = async () => {
    const res = await getStudents();
    setStudents(res.data);
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleAdd = async () => {
    if (!name || !studentId) {
      alert("Please fill all fields");
      return;
    }

    await addStudent({ name, studentId });
    setName("");
    setStudentId("");
    loadStudents();
  };

  return (
    <div className="w-full p-6">
      <div className="bg-white rounded-xl shadow p-6 w-full max-w-3xl mx-auto">
        <h2 className="text-xl font-semibold mb-4">
          Student Management
        </h2>

        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
          <input
            className="border rounded p-2 w-full"
            placeholder="ID"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
          />

          <input
            className="border rounded p-2 w-full"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <button
            onClick={handleAdd}
            className="bg-blue-600 text-white rounded px-4 py-2 w-full"
          >
            Add
          </button>
        </div>

        
        {students.length === 0 ? (
          <p className="text-gray-500 text-center">
            No students added yet
          </p>
        ) : (
          <ul className="divide-y">
            {students.map((s) => (
              <li key={s._id} className="py-2">
                <span className="font-medium">{s.studentId}</span> — {s.name}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
*/



import { useEffect, useState } from "react";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "../services/api";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [editingId, setEditingId] = useState(null);

  const loadStudents = async () => {
    const res = await getStudents();
    setStudents(res.data);
  };

  useEffect(() => {
    loadStudents();
  }, []);

  
  const handleAdd = async () => {
    if (!name || !studentId) {
      alert("Please fill all fields");
      return;
    }

    await addStudent({ name, studentId });
    setName("");
    setStudentId("");
    loadStudents();
  };

  
  const handleDelete = async (id) => {
    if (window.confirm("Delete this student?")) {
      await deleteStudent(id);
      loadStudents();
    }
  };

  
  const handleEdit = (student) => {
    setEditingId(student._id);
    setName(student.name);
    setStudentId(student.studentId);
  };

  
  const handleUpdate = async () => {
    if (!name || !studentId) {
      alert("Please fill all fields");
      return;
    }

    await updateStudent(editingId, { name, studentId });
    setEditingId(null);
    setName("");
    setStudentId("");
    loadStudents();
  };

  return (
    <div className="w-full p-6">
      <div className="bg-white rounded-xl shadow p-6 w-full max-w-3xl mx-auto">
        <h2 className="text-xl font-semibold mb-4">
          Student Management
        </h2>

        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6">
          <input
            className="border rounded p-2 w-full"
            placeholder="ID"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
          />

          <input
            className="border rounded p-2 w-full"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          {editingId ? (
            <button
              onClick={handleUpdate}
              className="bg-green-600 text-white rounded px-4 py-2"
            >
              Update
            </button>
          ) : (
            <button
              onClick={handleAdd}
              className="bg-blue-600 text-white rounded px-4 py-2"
            >
              Add
            </button>
          )}

          {editingId && (
            <button
              onClick={() => {
                setEditingId(null);
                setName("");
                setStudentId("");
              }}
              className="bg-gray-400 text-white rounded px-4 py-2"
            >
              Cancel
            </button>
          )}
        </div>

        
        {students.length === 0 ? (
          <p className="text-gray-500 text-center">
            No students added yet
          </p>
        ) : (
          <ul className="divide-y">
            {students.map((s) => (
              <li
                key={s._id}
                className="py-2 flex justify-between items-center"
              >
                <span>
                  <span className="font-medium">{s.studentId}</span> — {s.name}
                </span>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(s)}
                    className="text-blue-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(s._id)}
                    className="text-red-600"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
