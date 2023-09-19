'use client';
import React, { useState } from 'react';
import '../styles/PricingPage.css'
import '../styles/globals.css'
import { createCheckoutSession } from '../api';

export default function Pricing() {

    const [isYealy, setIsYearly] = useState(false)

    function switchPlans(isChecked: boolean) {
        if(isChecked){
            setIsYearly(true)
        } else {
            setIsYearly(false)
        }
    }

    const handleCheckoutSubmit = async(event: any) => {
        const result = await createCheckoutSession()
      }

    return(
        <div className='pricing'>          
            <h1>Our pricing plans!</h1>

            <div className="switchWrap">
                <p className={isYealy ? "opac": ""}>Monthly</p>
                <label className="switch">
                    <input type="checkbox" onChange={(e) => switchPlans(e.target.checked)}/>
                    <span className="slider round"></span>
                </label>
                <p className={isYealy ? "": "opac"}>Annualy</p>
            </div>

            <div className='pricingCards'>
                <div className='freePlan'>
                    <h2>Free plan</h2>
                    <h3>$0<span>{isYealy ? "/year" : "/month"}</span></h3>
                    <ul>
                        <li>Single line comments</li>
                        <li>AI enhanced</li>
                        <li>Supports JS/TS</li>
                        <li>GitHub issues support</li>
                    </ul>
                    <div className='buttonWrap'>
                        <button className='button grey'>Get extension</button>
                    </div>
                </div>
                
                <div className='payedPlan'>
                    <h2>Premium plan</h2>
                    <h3>{isYealy ? "$89" : "$9"}<span>{isYealy ? "/year" : "/month"}</span></h3>
                    <ul>
                        <li>Single line & Docstrings comments</li>
                        <li>AI enhanced</li>
                        <li>JSDoc compatible</li>
                        <li>Supports JS/TS/ReactJS</li>
                        <li>E-mail support</li>
                    </ul>

                    <div className='buttonWrap'>
                        <form onSubmit={handleCheckoutSubmit} method="POST">
                            <button type="submit" id="checkout-button" className='button blue'>Buy plan</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}