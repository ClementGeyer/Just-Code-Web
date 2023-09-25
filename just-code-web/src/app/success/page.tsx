'use client';
import React, { useState } from 'react';
import '../styles/Success.css'
import '../styles/globals.css'

export default async function Success() {
    
    const goDashboard = () => {
        window.location.href = "/dashboard";
    };

    return(
        <div className="paymentSuccess">
            <div className="paymentSuccessContent">
                <h2>Your payment has been accepted</h2>
                <div className="wrapperSuccess"> 
                    <svg className="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
                        <circle className="checkmark__circle" cx="26" cy="26" r="25" fill="none"/>
                        <path className="checkmark__check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
                    </svg>
                </div>
                <button className="button blue" onClick={goDashboard}>Go to dashboard</button>
            </div>
        </div>
    )
}