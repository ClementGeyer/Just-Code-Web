'use client';
import React, { useState } from 'react';
import '../styles/Success.css'
import '../styles/globals.css'
import { NextSeo } from 'next-seo';

/**
 * @module Success
 * @type {React.FC}
 * @description This component renders a success message for a payment and provides a button to redirect the user to the dashboard page. It includes a checkmark SVG icon to indicate the success of the payment.
 * @requires module:React
 * @example <Success />
 */
export default async function Success() {
    // Function to redirect the user to the dashboard page
    const goDashboard = () => {
        window.location.href = "/dashboard";
    };

    return(
        <div className="paymentSuccess">
             <NextSeo
                title="JustCodeAI - Payment success"
                description="Success page when client purchases the VSCode extension."
            />
            <div className="paymentSuccessContent">
                <h1>Your payment has been accepted</h1>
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