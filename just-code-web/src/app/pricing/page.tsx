'use client';
import React, { useState } from 'react';
import NavBar from '../components/NavBar';
import '../styles/PricingPage.css'
import '../styles/globals.css'

export default function Home() {

    return(
        <div className='main'>
            <NavBar/>
            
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
                    <h2>Premium plan</h2>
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
                        <button className='button grey'>Subscribe $9.99/mo</button>
                    </div>
                </div>
            </div>
        </div>
    )
}