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

            <div className="jsdocShowcaseBloc">
                    <div className="bloc">
                        <div className="blocText">
                            <h1>JSDoc compatible comments</h1>
                            <p>Generating comments with JustCode allows you to generate a jsDoc HTML documentation website in no time without even thinking about your comments !</p>
                        </div>
                        <div className="blocVideo">
                            <p>video</p>
                        </div>
                    </div>
                    <div className="bloc">
                        <div className="blocVideo">
                            <p>video</p>
                        </div>
                        <div className="blocText blocText-reverse">
                            <h1>Gain efficiency without giving up on documentation</h1>
                            <p>Writing comments helps a lot when you’re working in a team but are time consuming and can be easily delegated to an AI ! </p>
                        </div>
                    </div>
                </div>
        </div>
    )
}