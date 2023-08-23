'use client';
import React, { useState } from 'react';
import '../globals.css'
import './LandingPage.css'

export default function LandingPage() {

    return(
        <div className="landingPage">
            <div className='landingScreen'>
                <div className='landingScreenText'>
                    <h1>JustCode - AI extension commenting tool!</h1>
                    <p>Write the documentation for your project in a few minutes only by letting the AI understand and summarize your code in a comment.</p>
                    <ul>
                        <li>Gain efficiency</li>
                        <li>Accurate comments</li>
                        <li>Make JSDoc documentation website</li>
                    </ul>
                    <button>Get the extension!</button>
                </div>
                <p>video</p>
            </div>
        </div>
    )
}