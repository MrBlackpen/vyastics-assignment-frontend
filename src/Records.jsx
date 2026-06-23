import { useState, useEffect } from "react";
import { createRecord, getRecords } from "./api/api";

import "./records.css";

function Records() {
    const [records, setRecords] = useState([]);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        department: "",
        designation: "",
        date_of_joining: ""
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        const response = await createRecord(formData);
        setRecords([...records, response.data.data]);
        setFormData({
            name: "",
            email: "",
            department: "",
            designation: "",
            date_of_joining: ""
        });
    }

    const fetchRecords = async () => {
        const response = await getRecords();
        setRecords(response.data.data);
    }

    useEffect(() => {
        fetchRecords();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    return (
        <div className="records-page">
            <section className="records-panel">
                <h2 className="records-title">Add New Record</h2>
                <form className="records-form" onSubmit={handleSubmit}>
                    <input
                        name="name"
                        value={formData.name}
                        placeholder="Name"
                        onChange={handleChange}
                    />
                    <input
                        name="email"
                        value={formData.email}
                        placeholder="Email"
                        onChange={handleChange}
                    />
                    <input
                        name="department"
                        value={formData.department}
                        placeholder="Department"
                        onChange={handleChange}
                    />
                    <input
                        name="designation"
                        value={formData.designation}
                        placeholder="Designation"
                        onChange={handleChange}
                    />
                    <input
                        name="date_of_joining"
                        value={formData.date_of_joining}
                        placeholder="Date of Joining"
                        onChange={handleChange}
                    />
                    <button type="submit">Submit</button>
                </form>
            </section>

            <section className="records-panel records-table-panel">
                <div className="records-header-row">
                    <h2 className="records-title">Records</h2>
                    <button className="fetch-button" onClick={fetchRecords}>Fetch Records</button>
                </div>

                <div className="records-table-wrapper">
                    <table className="records-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Department</th>
                                <th>Designation</th>
                                <th>Date of Joining</th>
                            </tr>
                        </thead>
                        <tbody>
                            {records.map((record) => (
                                <tr key={record.id || record.email || Math.random()}>
                                    <td>{record.name}</td>
                                    <td>{record.email}</td>
                                    <td>{record.department}</td>
                                    <td>{record.designation}</td>
                                    <td>{record.date_of_joining || record.dateOfJoining}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
}

export default Records;
