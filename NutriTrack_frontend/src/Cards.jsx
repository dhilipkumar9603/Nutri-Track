import { Link } from "react-router-dom";

function Cards() {
    return (
        <>
            <div className="cards">
                <div className="card">
                    <div className="card-content">
                        <h2 className="card-title">MANAGEMENT</h2>
                        <ul className="Info">
                            <li>View student health index.</li>
                            <li>Management cannot edit student details.</li>
                            <li>Ensures data integrity.</li>
                        </ul>
                        <Link to="/login">
                            <button className="login-btn" id="lgbtn">Login</button>
                        </Link>
                    </div>
                </div>

                <div className="card">
                    <div className="card-content">
                        <h2 className="card-title">SECURITY</h2>
                        <ul className="Info">
                            <li>Modify the health index.</li>
                            <li>Student health status is hidden.</li>
                            <li>Authorized access only.</li>
                        </ul>
                        <Link to="/login">
                            <button className="login-btn" id="lgbtn1">Login</button>
                        </Link>
                    </div>
                </div>

                <div className="card">
                    <div className="card-content">
                        <h2 className="card-title">CANTEEN</h2>
                        <ul className="Info">
                            <li>View food items only.</li>
                            <li>Edit health index based on orders.</li>
                        </ul>
                        <Link to="/login">
                            <button className="login-btn" id="lgbtn2">Login</button>
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Cards;
