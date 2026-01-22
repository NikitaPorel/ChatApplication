import React from 'react';
import './Register.css'
import { Link } from 'react-router-dom';

const Register = () => {
    return (
        <div className='formContainer'>
            <div className="formWrapper">
                <span className="logo">ChitChat</span>
                <span className="title">Register</span>
                <form>
                    <input type="text" placeholder="Enter your name"/>
                    <input type="email" placeholder="email"/>
                    <input type="password" placeholder="password"/>
                    <input style={{display:"none"}} type="file" placeholder="file"/>
                    <label htmlFor="file">
                        <img src="" alt="" />
                        <span>Add an avatar</span>
                    </label>
                    <button>Sign up</button>
                </form>
                <p>You don't have an account?
                    <Link to="/login">Login</Link>
                </p>            </div>
        </div>
    )
}

export default Register;