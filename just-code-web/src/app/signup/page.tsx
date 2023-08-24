'use client';
import React, { useState } from 'react';
import NavBar from '../components/NavBar';
import '../styles/Login.css'
import '../styles/globals.css'
import InputBar from '../components/InputBar';

export default function Signup() {

    return(
        <div className='main'>
            <NavBar/>

            <h1>Create your account!</h1>

            <form className='loginForm'>
                <InputBar id="username" placeholder="Your username..." label="Username" />
                <InputBar id="password" placeholder="Your password..." label="Password" />
                <InputBar id="confirm" placeholder="Confirm your password..." label="Password Confirmation" />

                <input type="submit" title="Signup" className="loginSubmit" value="Signup"/>
            </form>
        </div>
    )
}