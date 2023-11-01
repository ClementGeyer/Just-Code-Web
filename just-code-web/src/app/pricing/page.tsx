'use client';
import React, { useState } from 'react';
import '../styles/PricingPage.css'
import '../styles/globals.css'
import { createCheckoutSession } from '../api';
import { useSession } from 'next-auth/react';
import { signIn } from 'next-auth/react';

export default function Pricing() {

    const [isYearly, setIsYearly] = useState(false)

    const { status, data } = useSession()
    console.log(status)

    function switchPlans(isChecked: boolean) {
        if(isChecked){
            setIsYearly(true)
        } else {
            setIsYearly(false)
        }
    }

    const handleCheckoutSubmit = async() => {
        if (status === "authenticated" && data.user?.email) {
            console.log('test')
            // await createCheckoutSession(isYearly, data.user.email).then(response => {
            //     if(response) {
            //         window.location.href = response
            //     }
            // })
            // .catch((error) => {
            //     console.log(error);
            // });
        } else {
            signIn("github")
        }
    }

    return(
        <div className='pricing'>          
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
                        <form onSubmit={handleCheckoutSubmit} method="POST">
                            <button className='button grey'>Get extension</button>
                        </form>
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
                        <form onSubmit={handleCheckoutSubmit} method="POST">
                            <button type="submit" id="checkout-button" className={status !== 'authenticated' ? 'button disabled'  : 'button blue'} disabled={status !== 'authenticated'}>Buy plan</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}