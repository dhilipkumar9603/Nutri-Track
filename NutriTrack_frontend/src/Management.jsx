import men from './assets/man_sign.webp';
import women from './assets/woman_sign.webp';
import question from './assets/question_mark.webp';
import React, { useState } from 'react';
import api from './api.jsx';
import './Management.css';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

function Management() {
    const [searchId, setSearchId] = useState('');
    const [student, setStudent] = useState(null);

    const handleSearch = async () => {
        try {
        const response = await api.get(`students/?id=${searchId}`);
        if (response.data.length > 0) {
            const studentData = response.data[0];

            // Get health index
            const healthResponse = await api.get(`health/?student_id=${studentData.id}`);
            if (healthResponse.data.length > 0) {
            studentData.healthIndex = healthResponse.data[0].index + "%";
            }

            // Get number of orders
            const ordersResponse = await api.get(`orders/?student_id=${studentData.id}`);
            studentData.numOrders = ordersResponse.data.length;

            setStudent(studentData);
        } else {
            alert("Student not found");
            setStudent(null);
        }
        } catch (err) {
        console.error(err);
        alert("Error fetching student data");
        }
    };

    const getProfileImage = (gender) => {
        if (gender === "M") return men;
        if (gender === "F") return women;
        return question;
    };

    const health_val = student && student.healthIndex
        ? parseFloat(student.healthIndex.replace('%', ''))
        : 0;

    const data = [
        { name: "Healthy", value: health_val },
        { name: "Unhealthy Food", value: 100 - health_val }
    ];

    const COLORS = ["#81c784", "#ff8a65"];

    return (
        <div className="mgmt-container">
        <div className="mgmt-content">
            {/* Profile Card */}
            <div className="mgmt-profile-card">
            <img src={student ? getProfileImage(student.gender) : question} alt="Profile" />
            <div className="mgmt-profile-name">{student ? student.name : "Unknown"}</div>

            <div style={{ width: '100%', height: '300px' }}>
                <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="value"
                    >
                    {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                </PieChart>
                </ResponsiveContainer>
            </div>
            </div>

            {/* Info Card */}
            <div className="mgmt-info-card">
            <div className="mgmt-frame-title">Student Details</div>

            <div className="mgmt-info-row">
                <input
                type="text"
                placeholder="Enter ID"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                />
                <button onClick={handleSearch}>Search</button>
            </div>

            <div className="mgmt-info-row">
                <label>ID</label>
                <input type="text" value={student ? student.id : "Unknown"} readOnly />
            </div>

            <div className="mgmt-info-row">
                <label>BMI</label>
                <input type="text" value={student ? student.bmi : "Unknown"} readOnly />
            </div>

            <div className="mgmt-info-row">
                <label>Health Index</label>
                <input type="text" value={student ? student.index_value : "Unknown"} readOnly />
            </div>

            <div className="mgmt-info-row">
                <label># Orders</label>
                <input type="text" value={student ? student.numOrders || 0 : "Unknown"} readOnly />
            </div>
            </div>
        </div>
        </div>
    );
}

export default Management;
