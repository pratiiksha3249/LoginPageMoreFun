
import { useState } from 'react';
import './App.css';
import './Loginpage.css' ;
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';


export default function Loginpage() {

const [login,setLogin]=useState(true);
  const navigate = useNavigate();
const [pass,setPass]=useState("");
const [error,setError]=useState("");
const [confirmPass,setConfirmpass]=useState("");
const [emaill,setEmail]=useState("");
const [emailerr,setErrorE]=useState("");

const handleLogin = (e) => {
  e.preventDefault();

  // Check email
  if (emaill.length === 0) {
    setErrorE("Incorrect Email !");
    return;
  }

  // Check password
  if (pass !== confirmPass) {
    setError("Incorrect Password !");
    return;
  }


  // If everything is correct → navigate
  setError("");
  setErrorE("");
  navigate("/loginsucc");
};

const handleSignup = (e) => {
  e.preventDefault();
  navigate("/signupsucc");
};


  
return (
    
    <div className="container">
        <div className="form-container">
            <div className="form-toggle">

                <button className={login ? 'active' : ""} onClick={() => setLogin(true)}>Login</button>
                <button  type="submit" className={!login ? 'active' : ""} onClick={() => setLogin(false)}>SignUp</button>
            </div>
            {login ? <>
                <div className='form'>
                    <h2>Login Form</h2>
                    <input type="email" onChange={(e) => setEmail(e.target.value)}  placeholder="Email"></input>
                    
                    <input type="password" placeholder="Password" onChange={(e) => setPass(e.target.value)}></input>
                    <input type="password" placeholder=" Confirm Password" onChange={(e) => setConfirmpass(e.target.value)}></input>
                  
                   <p className='error'>{emailerr}</p>
                   <p className='error'>{error}</p>
                 

                    <button onClick={handleLogin}>Login</button>

                    <p>Not a Member  <a href="#" onClick={() => setLogin(false)}>Signup now</a></p>
                </div>
            </> : <>
            <form>
                <div className="form">
                    <h2>Signup Form</h2>
                    <input type="email" placeholder="Email"></input>
                    <input type="password" placeholder="Password"></input>
                    <input type="password" placeholder=" Confirm Password" ></input>
                                                <p className='error'>{emailerr}</p>
                                            <p className='error'>{error}</p>

                   <button onClick={handleSignup}>Signup</button>

                </div>
           </form> </>}
        </div>
    </div>


)

}

