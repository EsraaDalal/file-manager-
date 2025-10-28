import './App.css';
import Login from './Auth/login';
import { BrowserRouter as Router,useNavigate, Routes, Route, useLocation } from 'react-router-dom';
import Register from './Auth/register';
import Filemang from './filemanger/filemang';
import Navbar from './filemanger/Navbar';
import Invitation from './invitaition/Invitation';
import Members from './invitaition/Members';
import { createContext, useState } from 'react';
import { createTheme, CssBaseline } from '@mui/material';
import { ThemeProvider } from '@emotion/react';
import FileAccept from './filemanger/FileAccept';
import {ToastContainer,toast}from'react-toastify';
import "react-toastify/dist/ReactToastify.css"
import { useEffect } from 'react';
import Notifications from './notifications/Notifications';
import NotificationsPage from './notifications/NotificationsPage';
import Backup from './filemanger/Backup';

export const ThemeContext = createContext();

function App() {
  const [themeMode, setThemeMode] = useState("light");

  const theme = createTheme({
    palette: {
      mode: themeMode, // الوضع (light أو dark)
      primary: {
        main: themeMode === "light" ? "#1976d2" : "#90caf9", // الأزرق
      },
      secondary: {
        main: themeMode === "light" ? "#2b2d30" : "#fff", // الأحمر
      },
      background: {
        default: themeMode === "light" ? "#ffffff" : "#3b3b3b", // لون الخلفية
        paper: themeMode === "light" ? "#f5f5f5" : "#292929", // لون البطاقات أو العناصر الورقية
        table: themeMode === "light" ? "#f5f5f5" : "#f1ebebc5", // لون البطاقات أو العناصر الورقية
      },
      text: {
        primary: themeMode === "light" ? "#000000" : "#ffffff", // النص الأساسي
        secondary: themeMode === "light" ? "#000" : "#fff", // النص الثانوي
      },
      
    },
  });

  const toggleTheme = () => {
    setThemeMode((prevMode) => (prevMode === "light" ? "dark" : "light"));
  };
  const location = useLocation(); // الحصول على المسار الحالي
  const navigate = useNavigate(); // دالة التنقل
  const iduser = localStorage.getItem('id');
  useEffect(() => {
    const isAuthenticated = localStorage.getItem('token');
    if (!isAuthenticated) {
      navigate('/login'); 
    }
  }, []); 
  return (
    <ThemeContext.Provider value={{ toggleTheme, themeMode }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <>
      <Notifications userId={iduser}  />
      <ToastContainer />
    </>
        {/* عرض Navbar فقط إذا لم يكن المسار /login أو /register */}
        {location.pathname !== "/login" && location.pathname !== "/register" && <Navbar />}
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path='/invitation/:id' element={<Invitation />} />
          <Route path='/members/:id' element={<Members />} />
          <Route path="/orders" element={<FileAccept />} />
          <Route path="/notificatoin" element={<NotificationsPage />} />
          <Route path="/Backup/:id" element={<Backup />} />
          <Route path="/" element={<Filemang />} />
        </Routes>
        <ToastContainer/>

      </ThemeProvider>
    </ThemeContext.Provider>
  );
}

export default App;
