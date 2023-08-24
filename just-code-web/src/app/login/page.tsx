'use client';
import React, { useState } from 'react';
import NavBar from '../components/NavBar';
import '../styles/Login.css'
import '../styles/globals.css'
import InputBar from '../components/InputBar';

export default function Home() {

    return(
        <div className='main'>
            <NavBar/>

            <h1>Please Login to your account!</h1>

            <form className='loginForm'>
                <InputBar id="username" placeholder="Your username..." label="Username" />
                <InputBar id="password" placeholder="Your password..." label="Password" />

                <input type="submit" title="Login" className="loginSubmit" value="Login"/>
            </form>
        </div>
    )
}