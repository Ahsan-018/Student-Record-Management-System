import React, { useState, useEffect } from "react";

function StudentForm({ onSubmit, editingStudent }) {

    const [formData, setFormData] = useState({
        studentName: "",
        rollNumber: "",
        email: "",
        department: "",
        semester: "",
        section: "",
        contactNumber: "",
        address: ""
    });

    useEffect(() => {
        if (editingStudent) {
            setFormData(editingStudent);
        }
    }, [editingStudent]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);

        setFormData({
            studentName: "",
            rollNumber: "",
            email: "",
            department: "",
            semester: "",
            section: "",
            contactNumber: "",
            address: ""
        });
    };

    return (
        <form onSubmit={handleSubmit} className="card p-4">
            <h4>Student Information</h4>

            {Object.keys(formData).map((field) => (
                <input
                    key={field}
                    className="form-control mb-3"
                    name={field}
                    placeholder={field}
                    value={formData[field]}
                    onChange={handleChange}
                    required
                />
            ))}

            <button className="btn btn-primary">
                {editingStudent ? "Update Student" : "Add Student"}
            </button>
        </form>
    );
}
const validateStudent = () => {

    if (Object.values(formData).some(value => !String(value).trim())) {
        alert("All fields are required!");
        return false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(formData.email)) {
        alert("Please enter a valid email!");
        return false;
    }

    return true;
};

export default StudentForm;