import React, { useEffect } from 'react'
import image from '../image/image1.jpg'
import { useNavigate } from 'react-router-dom';
import { useState } from 'react'
import { toast } from 'react-toastify';
import axios from 'axios';
const Register = () => {
    const navigate = useNavigate(); // دالة التنقل
    const [name,setName]=useState("");
    const [email,setEmail]=useState("");

    const [pass,setPass]=useState("");
    const [rePass,setRePass]=useState("");
    const register = () => {

      if (email !== "" && pass !== ""&&name!==""&&rePass!=="") {
        console.log(email)
        const data = new FormData();
        data.append("name",name)
        data.append("email", email);
        data.append("password", pass);
        data.append("password_confirmation", rePass);
        data.append("role", "customer");

        axios.post("http://127.0.0.1:8000/api/register", data).then((value) => {
          localStorage.setItem('token', JSON.stringify(value.data.data.token));
          localStorage.setItem('userData', JSON.stringify(value.data.data));
          localStorage.setItem('id', JSON.stringify(value.data.data.id));
          
          console.log(value.data.data.token)
          console.log(value.data)
          toast.success("تم تسجيل الدخول بنجاح")
           navigate('/')
        }).catch((error) => {
          console.log(error.response.data.message )
          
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
        <h2 className="login-title">Create account</h2>
        <form>
          <input type="text" placeholder="Name" className="input-field"  onChange={(e)=>{setName(e.target.value)}}/>
          <input type="text" placeholder="Email" className="input-field" onChange={(e)=>{setEmail(e.target.value)}} />
   

          <input type="password" placeholder="Password" className="input-field" onChange={(e)=>{setPass(e.target.value)}}/>
          <input type="password" placeholder="Password Confiorm" className="input-field" onChange={(e)=>{setRePass(e.target.value)}}/>
        </form>
        <button className="login-button"onClick={()=>{register()}}>Sing in</button>

      </div>
    </div>
  )
}

export default Register
