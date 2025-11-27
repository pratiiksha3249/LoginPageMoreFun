
import React from 'react'
import './App.css';

import { useNavigate } from 'react-router-dom';


const Loginsucc = () => {
  const navigate = useNavigate();

  const handleLogout=()=>{
          navigate("/");     
  }

  return (
    <div>
      <p className='loginsucc-para'>
        Loginsucc........!
        </p>
    <button onClick={handleLogout} className='loginsucc-btn'> Logout</button>
    </div>
  )
}

export default Loginsucc