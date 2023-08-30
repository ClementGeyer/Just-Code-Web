'use client';
import React, { useState } from 'react';
import '../styles/PricingPage.css'
import '../styles/globals.css'

export default function Pricing() {

    const [isYealy, setIsYearly] = useState(true)

    function switchPlans(isChecked: boolean) {
        if(isChecked){
            setIsYearly(false)
        } else {
            setIsYearly(true)
        }
    }

    return(
        <div className='pricing'>          
            <h1>Our pricing plans!</h1>

            <div className='pricingCards'>
                <div className='freePlan'>
                    <h2>Free plan</h2>
                    <ul>
                        <li>Single line comments</li>
                        <li>AI enhanced</li>
                        <li>Supports JS/TS</li>
                        <li>GitHub issues support</li>
                    </ul>
                    <div className='buttonWrap'>
                        <button className='button blue'>Get the extension!</button>
                    </div>
                </div>
                
                <div className='payedPlan'>
                    <div className="switchWrap">
                        <label className="switch">
                            <input type="checkbox" onChange={(e) => switchPlans(e.target.checked)}/>
                            <span className="slider round"></span>
                        </label>
                    </div>
                    <h2>Premium plan - {isYealy ? "Yearly" : "Monthly"}</h2>
                    <ul>
                        <li>Single line & Docstrings comments</li>
                        <li>AI enhanced</li>
                        <li>JSDoc compatible</li>
                        <li>Supports JS/TS/ReactJS</li>
                        <li>E-mail support</li>
                    </ul>
                    <div className='buttonWrap'>
                        <button className='button grey'>Upgrade { isYealy ? "$59" :"$6.99"}</button>
                    </div>
                </div>
            </div>
        </div>
    )
}