'use client';
import React, { useState } from 'react';
import InputBar from './components/InputBar';
import { sendFeedback } from './api';
import './styles/globals.css'
import './styles/LandingPage.css'
import MainDemo from "./videos/main_demo.mp4";
import JSDocDemo from "./videos/jsdoc_demo.mp4";

export default function Home() {
  
  const [thanksReport, setThanksReport] = useState(false);

  const handleFeedbackSubmit = async(event: any) => {
    event.preventDefault()

    const data = {
        name: event.target.name.value,
        feedback: event.target.text.value,
    }

    const result = await sendFeedback(data.name, data.feedback)
    
    //chelou le reuf
    if(result === "Feedback report created successfully"){
        setThanksReport(true);
    }
  }

  return (
    <div className='main'>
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

            <div className='videoBloc'>
                <video autoPlay loop muted className='videos'>
                    <source src={MainDemo} type="video/mp4" />
                </video>
            </div>
          </div>

          <hr/>

          <div className="jsdocShowcaseBloc">
              <div className="bloc">
                  <div className="blocText">
                      <h1>JSDoc compatible comments</h1>
                      <p>Generating comments with JustCode allows you to generate a jsDoc HTML documentation website in no time without even thinking about your comments !</p>
                  </div>
                  <div className='videoBloc'>
                <video autoPlay loop muted className='videos'>
                    <source src={JSDocDemo} type="video/mp4" />
                </video>
            </div>
              </div>
              <div className="bloc">
                    <div className='videoBloc'>
                        <video autoPlay loop muted className='videos'>
                            <source src={MainDemo} type="video/mp4" />
                        </video>
                    </div>
                  <div className="blocText blocText-reverse">
                      <h1 className="h1-reverse">Gain efficiency without giving up on documentation</h1>
                      <p>Writing comments helps a lot when you’re working in a team but are time consuming and can be easily delegated to an AI ! </p>
                  </div>
              </div>
          </div>

          <hr/>

          <div className="feedback">
              <h1>Send a feedback</h1>
              <p>Any constructive feedback will be greatly appreciated !</p>
              { thanksReport && <p className="feedbackThanks">Your report has been submitted and will be checked, thank you for supporting!</p> }
              <form className="form" onSubmit={handleFeedbackSubmit}>
                <InputBar id="name" placeholder="Enter your name, e.g. Michael Scott" label="Name" />
                <InputBar id="text" placeholder="Feedback text..." label="Feedback" />
                <input type="submit" title="Send" className="feedback-submit" value="Send" disabled={thanksReport}/>
              </form>
          </div>
      </div>
    </div>
  )
}
