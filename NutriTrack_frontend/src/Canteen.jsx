import React, { useState } from 'react';
import api from './api.jsx';
import men from './assets/man_sign.webp';
import women from './assets/woman_sign.webp';
import question from './assets/question_mark.webp';
import './Canteen.css';

function Canteen() {
    const fastFoodOptions = ['Burger', 'Pizza', 'Fries', 'Hot Dog', 'Sandwich', 'Tacos', 'Noodles', 'Pasta'];
    const [selectedFood, setSelectedFood] = useState('');
    const [searchId, setSearchId] = useState('');
    const [student, setStudent] = useState(null);

    const handleFoodSelection = (e) => {
        setSelectedFood(e.target.value);
    };

    const handleSearch = async () => {
        try {
        const response = await api.get(`students/?id=${searchId}`);
        if (response.data.length > 0) {
            setStudent(response.data[0]);
        } else {
            alert("Student not found");
        }
        } catch (err) {
        console.error(err);
        }
    };

    const handleSubmit = async () => {
        if (!student || !selectedFood) {
        alert("Please select a student and food item");
        return;
        }

        try {
        await api.post('orders/', {
            student_id: student.id,
            food_item: selectedFood,
            quantity: 1,
        });
        alert("Order placed successfully!");
        setSelectedFood('');
        } catch (err) {
        console.error(err);
        alert("Error placing order");
        }
    };

    const getProfileImage = (gender) => {
        if (gender === "male") return men;
        if (gender === "female") return women;
        return question;
    };

    return (
        <div className="cant-container">
        <div className="cant-content">
            {/* Profile Card */}
            <div className="cant-profile-card">
            <img src={student ? getProfileImage(student.gender) : question} alt="Profile" />
            <div className="cant-profile-name">{student ? student.name : "Unknown"}</div>
            </div>

            {/* Info Card */}
            <div className="cant-info-card">
            <div className="cant-frame-title">Student Details</div>

            <div className="cant-info-row">
                <input type="text" placeholder="Enter ID" value={searchId} onChange={(e) => setSearchId(e.target.value)} />
                <button onClick={handleSearch}>Search</button>
            </div>

            <div className="cant-info-row">
                <label>ID</label>
                <input type="text" value={student ? student.id : "Unknown"} readOnly />
            </div>
            </div>
        </div>

        {/* Food Input Card */}
        <div className="cant-food-input">
            <h2>Fast Food Selector</h2>
            <label>Choose Your Fast Food:</label>
            <select value={selectedFood} onChange={handleFoodSelection} className="dropdown">
            <option value="">Select Food</option>
            {fastFoodOptions.map((item, index) => (
                <option key={index} value={item}>{item}</option>
            ))}
            </select>
            <button onClick={handleSubmit} className="submit-btn">Submit</button>
        </div>
        </div>
    );
}

export default Canteen;
