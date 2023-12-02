'use client';
import React, { useState } from 'react';
import '../styles/Cancel.css'
import '../styles/globals.css'
import { NextSeo } from 'next-seo';

/**
 * @module Cancel
 * @type {React.FC}
 * @description This component renders a payment error message with a cancel button. When the cancel button is clicked, the user is redirected to the pricing page.
 * @requires module:React
 * @example <Cancel />
 */
export default async function Cancel() {

	/**
	 * Redirects the user to the pricing page.
	 * @function
	 * @name returnPricing
	 * @description Redirects the user to the pricing page.
	 */
    const returnPricing = () => {
        window.location.href = "/pricing"
    };

    return(
        <div className="paymentError">
            <NextSeo
                title="JustCodeAI - Payment refused"
                description="Errpr page when client purchases the VSCode extension."
            />
            <div className="paymentErrorContent">
                <h1>Your payment has been refused</h1>
                <div className="wrapperCancel"> 
                    <svg className="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
                        <circle className="checkmark_circle" cx="26" cy="26" r="25" fill="none"/>
                        <path className="checkmark_check" fill="none" d="M14.1 14.1l23.8 23.8 m0,-23.8 l-23.8,23.8"/>
                    </svg>
                </div>
                <button className="button blue" onClick={returnPricing}>Return to pricing page</button>
            </div>
        </div>
    )
}