import logo from './assets/NutriTrack_logo3.webp';
import Menu from './menu.jsx';
import { useNavigate } from "react-router-dom";
import './Header.css';
function Header() {
    return (
        <>
            <div className="header transition">
                <div className="profile">
                    <img
                        src={logo}
                        alt="Profile"
                        className="profile-img"
                    />
                    <h1 className="title">NutriTrack</h1>
                </div>
                <Menu />
            </div>
        </>
    );
}

export default Header;
