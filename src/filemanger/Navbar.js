import React, { useContext, useState } from "react";
import "./Navbar.css";
import FolderIcon from '@mui/icons-material/Folder';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import NotificationsIcon from '@mui/icons-material/Notifications';
import { Button } from "@mui/material";
import syria from '../image/syria.png'
import usa from '../image/usa.png'
import cover from '../image/image1.jpg'
import person from '../image/person.jpg'
import { ThemeContext } from "../App";
import { useTheme } from "@emotion/react";
import { useNavigate } from "react-router-dom";
const Navbar = () => {
  const navigate = useNavigate(); // دالة التنقل
  const { toggleTheme, themeMode } = useContext(ThemeContext);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const toggleProfileDropdown = () => {
    setIsProfileOpen(!isProfileOpen);
  };
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };
  const theme = useTheme(); // الوصول إلى الثيم
  const userData =JSON.parse(localStorage.getItem('userData'));
  const logout=()=>{
    localStorage.removeItem('userData');
    localStorage.removeItem('token');
    navigate('/login')


  }
  return (
    <nav className="navbar"
    style={{
      backgroundColor: theme.palette.background.paper, 
      color: theme.palette.text.primary, // لون النص
      
    }}
    >
      <div className="navbar-left">
       
        <FolderIcon/>
        <span className="file-manager"
        style={{ color: theme.palette.secondary.main }}
        >File Manager</span>
      </div>
      

      <div className="navbar-right">
        <div>
          {/* زر لتغيير الثيم */}
          <Button onClick={toggleTheme}>
            {themeMode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
          </Button>
          <Button>
            <NotificationsIcon onClick={() => navigate('/notificatoin')}/>
          </Button>
         
        </div>
        {/* <div className="language-dropdown" onClick={toggleDropdown}>
          <img
            src={usa}
          
            className="flag-icon"
          />
          <span className="language-name" style={{ color: theme.palette.secondary.main }}>English</span>
          <div className={`dropdown ${isDropdownOpen ? "show" : ""}`}>
            <div className="dropdown-item">
              <img
                src={usa}
              
                className="flag-icon"
              />
              English
            </div>
            <div className="dropdown-item">
              <img
                src={syria}
                alt="Spain flag"
                className="flag-icon"
              />
              Arbic
            </div>
          </div>
        </div> */}
<h5>{userData.name}</h5>
        <div className="profile-icon">
        <div className="profile-container">
          <div className="profile-icon" onClick={toggleProfileDropdown}>
            P
          </div>
          {isProfileOpen && (
  <div className="profile-dropdown">
    
    <div className="profile-cover">
      <img
        src={cover}
        
        className="cover-image"
      />
    </div>
   
    <img
      src={person}
     
      className="profile-avatar"
    />
    <h4>{userData.name}</h4>
    <ul>
    {/* <li className="sign-out" style={{color:"#7754b3"}} onClick={() => navigate('/orders')}>Orders</li> */}
      <li className="sign-out" onClick={()=>{logout()}}>Sign Out!</li>
    </ul>
  </div>
)}

        </div>
          
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
