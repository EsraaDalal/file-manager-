import React, { useEffect } from 'react'
import image from '../image/image1.jpg'
import '../Auth/login.css'
import { useNavigate } from 'react-router-dom';
import { useState } from 'react'
import axios from 'axios';
import {toast} from 'react-toastify'
const Login = () => {
    const navigate = useNavigate(); 

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const login = () => {

      if (email !== "" && password !== "") {
        console.log(email)
        const data = new FormData();
        data.append("email", email);
        data.append("password", password);
        axios.post("http://127.0.0.1:8000/api/login", data).then((value) => {
          localStorage.setItem('token', JSON.stringify(value.data.data.token));
          localStorage.setItem('userData', JSON.stringify(value.data.data));
          localStorage.setItem('id', JSON.stringify(value.data.data.id));

          console.log(value.data.data.token)
          console.log(value.data)
          toast.success(
            "تم تسجيل الدخول بنجاح",
            
          )
           navigate('/')
        }).catch((error) => {
          
          toast.error(
          "حدث خطأ أدخل معلومات صحيحة و تأكد من الاتصال"
            
          )
          console.log(error)
        })
  
      }else{
          
        toast.warning(
          "ادخل كل الحقول"
            
          )
      }
    }
  useEffect((()=>{  return () => {
    toast.dismiss();
  };}),[])
  return (
    <div className="container">
      <img src={image} className='photo'/>
      <div className="overlay"></div>
      <div className="login-box">
        <h2 className="login-title">Sing in</h2>
        <form>
          <input type="text" placeholder="Email" className="input-field" onChange={(e) => setEmail(e.target.value)} />
          <input type="password" placeholder="Password" className="input-field" onChange={(e) => setPassword(e.target.value)} />
        </form>
        <button className="login-button" onClick={() => {login()}}>Sing in</button>

        <div className='line'></div>
        <div className='account'>Don't have an account?</div>
        <button  onClick={() => navigate('/register')}
         className="register-button">Register now</button>
      </div>
    </div>
  )
}

export default Login

