function StudentTable({ students, onEdit, onDelete }) {

    return (
        <table className="table table-bordered table-striped">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Roll Number</th>
                    <th>Email</th>
                    <th>Department</th>
                    <th>Semester</th>
                    <th>Actions</th>
                </tr>
            </thead>

            <tbody>
                {students.map((student) => (
                    <tr key={student._id}>
                        <td>{student.studentName}</td>
                        <td>{student.rollNumber}</td>
                        <td>{student.email}</td>
                        <td>{student.department}</td>
                        <td>{student.semester}</td>

                        <td>
                            <button
                                className="btn btn-warning btn-sm me-2"
                                onClick={() => onEdit(student)}
                            >
                                Edit
                            </button>

                            <button
                                className="btn btn-danger btn-sm"
                                onClick={() => onDelete(student._id)}
                            >
                                Delete
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

export default StudentTable;