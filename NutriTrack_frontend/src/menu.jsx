import './menu.css'
import { useState } from "react";
import { useNavigate } from "react-router-dom";
function Menu(){
    const [isOpen, setIsOpen] = useState(false);

    const sendEmail = () => {
        window.location.href = "https://mail.google.com/mail/?view=cm&fs=1&to=dhilipkumarkolasanakota@gmail.com&su=Report%20Issue&body=Describe%20your%20issue%20here";
    };
    const navigate=useNavigate();

    return (
        <div>
        
        

        {/* Side Menu */}
        <div className={`side-menu ${isOpen ? "open" : ""}`}>
            
            
            <nav>
            <a onClick={() => navigate('/')}>&#x2302; &nbsp;Home</a>

            <a onClick={() => navigate('/about')}>&#8505; &nbsp;About</a>
            <a onClick={() => navigate('/help')}>&#x3F;&nbsp;&nbsp;Help</a>
            <a onClick={sendEmail}>&nbsp;Report</a>
            </nav>
        </div>
        </div>
    );
}
export default Menu;