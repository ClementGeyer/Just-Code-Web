'use client';
import React, { useState } from 'react';
import '../styles/PricingPage.css'
import '../styles/globals.css'
import { createCheckoutSession, findOrCreateUser } from '../api';
import { useSession } from 'next-auth/react';
import { signIn } from 'next-auth/react';
import { NextSeo } from 'next-seo';

/**
 * @module Pricing
 * @type {React.FC}
 * @description This component renders a pricing page with two plans: a free plan and a premium plan. It allows the user to switch between monthly and yearly billing cycles and handles the submission of the checkout form. If the user is authenticated and has an email, it creates a checkout session and redirects the user to the response URL. If the user is not authenticated, it prompts the user to sign in with GitHub.
 * 
 * @requires module:useSession
 * @requires module:createCheckoutSession
 * @requires module:signIn
 * 
 * @example
 * <Pricing />
 */
export default function Pricing() {

    const [isYearly, setIsYearly] = useState(false)

    const { status, data } = useSession()

	/**
	 * @function
	 * @name switchPlans
	 * @description Toggles the value of the "isYearly" state based on the value of the "isChecked" parameter.
	 * 
	 * @param {boolean} isChecked - The value indicating whether the switch is checked or not.
	 */
    function switchPlans(isChecked: boolean) {
        if(isChecked){
            setIsYearly(true)
        } else {
            setIsYearly(false)
        }
    }

	/**
	 * @function
	 * @name handleCheckoutSubmit
	 * @description Handles the submission of the checkout form. If the user is authenticated and has an email, it creates a checkout session and redirects the user to the response URL. If the user is not authenticated, it prompts the user to sign in with GitHub.
	 */
    const handleCheckoutSubmit = () => {
        if (status === "authenticated" && data.user?.email) {
            createCheckoutSession(isYearly, data.user.email).then(response => {
                if(response) {
                    window.open(response)
                }
            })
            .catch((error) => {
                console.log(error);
            });
        } else {
            console.log('signin')
            signIn("github")
        }
    }

    return(
        <div className='pricing'> 
            <NextSeo
                title="JustCodeAI - Pricing page"
                description="A page that showcases the pricing plan for JustCode extension."
            />
            <h1>Our pricing plans!</h1>

            <div className="switchWrap">
                <p className={isYearly ? "opac": ""}>Monthly</p>
                <label className="switch">
                    <input type="checkbox" onChange={(e) => switchPlans(e.target.checked)}/>
                    <span className="slider round"></span>
                </label>
                <p className={isYearly ? "": "opac"}>Annualy</p>
            </div>

            <div className='pricingCards'>
                <div className='freePlan'>
                    <h2>Free plan</h2>
                    <h3>$0<span>{isYearly ? "/year" : "/month"}</span></h3>
                    <ul>
                        <li>Single line comments</li>
                        <li>AI enhanced</li>
                        <li>Supports JS/TS</li>
                        <li>GitHub issues support</li>
                    </ul>
                    <div className='buttonWrap'>
                        <button className='button grey' onClick={() => window.location.href = "https://marketplace.visualstudio.com/items?itemName=CGEDev.justcodeai"}>Get extension</button>
                    </div>
                </div>
                
                <div className='payedPlan'>
                    <h2>Premium plan</h2>
                    <h3>{isYearly ? "$89" : "$9"}<span>{isYearly ? "/year" : "/month"}</span></h3>
                    <ul>
                        <li>Single line & Docstrings comments</li>
                        <li>AI enhanced</li>
                        <li>JSDoc compatible</li>
                        <li>Supports JS/TS/ReactJS</li>
                        <li>E-mail support</li>
                    </ul>

                    <div className='buttonWrap'>
                        <button type="submit" onClick={handleCheckoutSubmit} id="checkout-button" className='button blue'>Buy plan</button>
                    </div>
                </div>
            </div>
        </div>
    )
}