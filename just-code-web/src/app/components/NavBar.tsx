'use client';
import React, { useState } from 'react';
import '../styles/globals.css'
import '../styles/NavBar.css'

export default function NavBar() {

    return(
        <div className="navbar">
            <div className="navbarElements">
                <p>Home</p>
                <p>Pricing</p>
                <p>Login</p>
                <p>Signup</p>
            </div>
        </div>
    )
}