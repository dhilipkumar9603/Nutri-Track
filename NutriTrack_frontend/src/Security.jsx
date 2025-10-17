import React, { useState } from "react";
import api from "./api.jsx"; // ✅ your axios instance for Django backend
import men from "./assets/man_sign.webp";
import women from "./assets/woman_sign.webp";
import question from "./assets/question_mark.webp";
import "./Security.css";

function Security() {
  // 🧩 Food data categories
  const foodData = {
    Fruits: ["Apple", "Banana", "Orange", "Mango", "Pineapple"],
    Vegetables: ["Carrot", "Broccoli", "Spinach", "Potato", "Tomato"],
    Grains: ["Rice", "Wheat", "Oats", "Quinoa", "Barley"],
    Dairy: ["Milk", "Cheese", "Butter", "Yogurt"],
    Beverages: ["Tea", "Coffee", "Juice", "Smoothie"],
  };

  // 🧠 State management
  const [searchId, setSearchId] = useState("");
  const [student, setStudent] = useState(null);
  const [selectedType, setSelectedType] = useState("");
  const [foodOptions, setFoodOptions] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredOptions, setFilteredOptions] = useState([]);
  const [selectedFood, setSelectedFood] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);

  // 🔍 Search student from backend
  const handleSearch = async () => {
    if (!searchId.trim()) {
      alert("Please enter a Student ID");
      return;
    }

    setLoading(true);
    try {
      const response = await api.get(`students/?student_id=${searchId}`);
      if (response.data.length > 0) {
        setStudent(response.data[0]);
      } else {
        alert("Student not found");
        setStudent(null);
      }
    } catch (err) {
      console.error(err);
      alert("Error fetching student data");
    } finally {
      setLoading(false);
    }
  };

  // 👤 Profile image logic
  const getProfileImage = (gender) => {
    if (gender === "M") return men;
    if (gender === "F") return women;
    return question;
  };

  // 🎯 Food type selection
  const handleTypeChange = (e) => {
    const type = e.target.value;
    setSelectedType(type);
    setFoodOptions(foodData[type] || []);
    setFilteredOptions(foodData[type] || []);
    setSelectedFood("");
    setSearchTerm("");
  };

  // 🔎 Food search filtering
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    if (!value) {
      setFilteredOptions(foodOptions);
    } else {
      const filtered = foodOptions.filter((item) =>
        item.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredOptions(filtered.length ? filtered : ["Food item not found"]);
    }
  };

  // 🍴 Handle food selection
  const handleFoodSelection = (e) => {
    setSelectedFood(e.target.value);
  };

  // 🧾 Submit order to backend
  const handleSubmit = async () => {
    if (!student) {
      alert("Search for a student first!");
      return;
    }

    if (!selectedType || !selectedFood || selectedFood === "Food item not found") {
      alert("Please select valid food type and item.");
      return;
    }

    try {
      // You might want to fetch food ID from your backend if you have a food table.
      // For now, assume backend can match food by name.
      const orderPayload = {
        student: student.id,
        items: [
          {
            food_name: selectedFood, // Backend can resolve name → ID
            quantity: quantity,
          },
        ],
      };

      await api.post("orders/", orderPayload);
      alert("✅ Order placed successfully and health index updated!");

      // Reset inputs
      setSelectedType("");
      setFoodOptions([]);
      setSearchTerm("");
      setFilteredOptions([]);
      setSelectedFood("");
      setQuantity(1);
    } catch (err) {
      console.error(err);
      alert("Error placing order");
    }
  };

  return (
    <div className="scrt-container">
      <div className="scrt-content">
        {/* Profile Card */}
        <div className="scrt-profile-card">
          <img
            src={student ? getProfileImage(student.gender) : question}
            alt="Profile"
          />
          <div className="scrt-profile-name">
            {student ? student.name : "Unknown"}
          </div>
        </div>

        {/* Info Card */}
        <div className="scrt-info-card">
          <div className="scrt-frame-title">Student Details</div>

          <div className="scrt-info-row">
            <input
              type="text"
              placeholder="Enter ID"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
            />
            <button onClick={handleSearch}>
              {loading ? "Searching..." : "Search"}
            </button>
          </div>

          <div className="scrt-info-row">
            <label>ID</label>
            <input
              type="text"
              value={student ? student.student_id : "Unknown"}
              readOnly
            />
          </div>

          <div className="scrt-info-row">
            <label>Height</label>
            <input
              type="text"
              value={student ? `${student.height_cm} cm` : "Unknown"}
              readOnly
            />
          </div>

          <div className="scrt-info-row">
            <label>Weight</label>
            <input
              type="text"
              value={student ? `${student.weight_kg} kg` : "Unknown"}
              readOnly
            />
          </div>

        </div>
      </div>

      {/* Food Input Card */}
      <div className="scrt-food-input">
        <h2>Food Selector</h2>

        {/* Food Type Dropdown */}
        <label>Food Type:</label>
        <select
          value={selectedType}
          onChange={handleTypeChange}
          className="dropdown"
        >
          <option value="">Select Type</option>
          {Object.keys(foodData).map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>

        {/* Food Item Search */}
        {selectedType && (
          <div className="scrt-food-input">
            <label>Food Item:</label>
            <input
              type="text"
              placeholder="Search food item..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="input-box"
            />
            <select
              className="dropdown"
              value={selectedFood}
              onChange={handleFoodSelection}
            >
              {filteredOptions.map((item, index) => (
                <option key={index} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Quantity Input */}
        <label>Quantity:</label>
        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          className="input-box"
        />

        {/* Submit Button */}
        <button onClick={handleSubmit} className="submit-btn">
          Submit
        </button>
      </div>
    </div>
  );
}

export default Security;
