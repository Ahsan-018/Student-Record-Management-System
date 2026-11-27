import { useState, useEffect } from "react";
import axios from "axios";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";

const API = "http://localhost:5000/api/students";

function App() {

    const [students, setStudents] = useState([]);
    const [editingStudent, setEditingStudent] = useState(null);
    const [search, setSearch] = useState("");
    const [message, setMessage] = useState("");

    const getStudents = async () => {
        const response = await axios.get(API);
        setStudents(response.data);
    };

    useEffect(() => {
        getStudents();
    }, []);

    const handleSubmit = async (data) => {
        try {
            if (editingStudent) {
                await axios.put(`${API}/${editingStudent._id}`, data);
                setMessage("Student updated successfully!");
                setEditingStudent(null);
            } else {
                await axios.post(API, data);
                setMessage("Student added successfully!");
            }

            getStudents();
        } catch (error) {
            setMessage(error.response?.data?.message || "Operation failed");
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this student?")) {
            try {
                await axios.delete(`${API}/${id}`);
                setMessage("Student deleted successfully!");
                getStudents();
            } catch (error) {
                setMessage("Delete failed!");
            }
        }
    };

    const filteredStudents = students.filter(student =>
        student.studentName.toLowerCase().includes(search.toLowerCase()) ||
        student.rollNumber.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="container mt-4">
            <h2 className="text-center mb-4">
                Student Record Management System
            </h2>

            {message && <div className="alert alert-info">{message}</div>}

            <StudentForm
                onSubmit={handleSubmit}
                editingStudent={editingStudent}
            />

            <h4 className="mt-4">View Students</h4>

            <input
                className="form-control mb-3"
                placeholder="Search by name or roll number"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <StudentTable
                students={filteredStudents}
                onEdit={setEditingStudent}
                onDelete={handleDelete}
            />
        </div>
    );
}

export default App;