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
        <div className='main'>          
            <h1>Our pricing plans!</h1>

            <div className='pricingCards'>
                <div className='freePlan'>
                    <h2>Free plan</h2>
                    <ul>
                        <li>aqdqsdg</li>
                        <li>qqsdsqdfb</li>
                        <li>cggshf</li>
                        <li>fbdcxbfd</li>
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
                        <li>sfbfsbfda</li>
                        <li>bfbfsbsbb</li>
                        <li>sfbdbfs</li>
                        <li>sdvsvs</li>
                        <li>sdvsvs</li>
                        <li>sdvsvs</li>
                        <li>sdvsvs</li>
                    </ul>
                    <div className='buttonWrap'>
                        <p className="promoText">Save 15%</p>
                        <button className='button grey'>Subscribe $9.99/mo</button>
                    </div>
                </div>
            </div>
        </div>
    )
}