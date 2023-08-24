'use client';
import React, { useState } from 'react';
import '../globals.css'
import './LandingPage.css'
import { sendFeedback } from '../api';

export default function LandingPage() {

    const [thanksReport, setThanksReport] = useState(false);

    const handleFeedbackSubmit = async(event: any) => {
        console.log(event)
        event.preventDefault()
    
        const data = {
            name: event.target.name.value,
            feedback: event.target.feedback.value,
        }

        const result = await sendFeedback(data.name, data.feedback)
        
        //chelou le reuf
        if(result === "Feedback report created successfully"){
            setThanksReport(true);
        }
    }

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

            <div className="feedback">
                <h1>Send a feedback</h1>
                <p>Any constructive feedback will be greatly appreciated !</p>
                { thanksReport && <p className="feedbackThanks">Your report has been submitted and will be checked, thank you for supporting!</p> }
                <form className="form" onSubmit={handleFeedbackSubmit}>
                    <div className="Wrapper">
                        <div className="Input">
                            <input type="text" id="name" className="Input-text" placeholder="Enter your name, e.g. Michael Scott" required/>
                            <label className="Input-label">Name</label>
                        </div>
                    </div>

                    <div className="Wrapper">
                        <div className="Input">
                            <input type="text" id="feedback" className="Input-text" placeholder="Your feedback comment..." required/>
                            <label className="Input-label">Feedback</label>
                        </div>
                    </div>

                    <input type="submit" title="Send" className="feedback-submit" value="Send" disabled={thanksReport}/>
                </form>
            </div>
        </div>
    )
}