'use client';
import React, { useState } from 'react';
import InputBar from './components/InputBar';
import { sendFeedback } from './api';
import './styles/globals.css'
import './styles/LandingPage.css'
import { NextSeo } from 'next-seo';

/**
 * @module Home
 * @type {React.FC}
 * @description This component is the home page of the application. It displays a landing screen with a video and some text, a showcase of how the JSDoc commenting feature works, and a feedback form. The user can submit their name and feedback through the form, and a thank you message is displayed upon successful submission.
 * @requires module:InputBar
 * @example <Home />
 */
export default function Home() {
  
  const [thanksReport, setThanksReport] = useState(false);
  const [premiumExplanation, setPremiumExplanation] = useState(false)

/**
 * @function
 * @name handleFeedbackSubmit
 * @description Handles the submission of feedback form
 * 
 * @param {Object} event - The event object
 * 
 * @return {void}
 */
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
      <NextSeo
        title="JustCodeAI - Landing Page"
        description="Landing page for the JustCode website."
      />
      <div className="landingPage">
          <div className='landingScreen'>
              <div className='landingScreenText'>
                  <h1>Spend Less Time Commenting, <span>More Time Innovating</span></h1>
                  <p>Simplify Your Workflow, let AI Handle Your Comments</p>
                  <ul>
                      <li>Time-Saving Code Commenting</li>
                      <li>Intelligent Docstring Generation</li>
                      <li>Effortless Team Collaboration</li>
                  </ul>
                  <button className='button main' onClick={() => window.location.href = "https://marketplace.visualstudio.com/items?itemName=CGEDev.justcodeai"}>Try for Free!</button>
              </div>
              <div className='videoBloc mainvideo'>
              <video
                  src="https://res.cloudinary.com/dmrglssqn/video/upload/f_auto:video,q_auto/pxefjh25bjyltzh7w6mo"
                  className='videos'
                  autoPlay
                  muted
                  controls={false}
                  loop
                ></video>
              </div>
          </div>

          <div className="jsdocShowcaseBloc">
            <div className='exp-button-wrap'>
              <button className={premiumExplanation ? 'exp-button ' : 'exp-button selected'} onClick={() => setPremiumExplanation(false)}>Basic</button>
              <button className={premiumExplanation ? 'exp-button selected' : 'exp-button'} onClick={() => setPremiumExplanation(true)}>Premium</button>
            </div>
            <h2 className='jsdocShowcaseTitle'>Enhance Collaboration and Productivity with JustCode</h2>
            {
              premiumExplanation && 
                <><div className="bloc">
                    <div className="blocText">
                        <h3>Step 1: What is handled?</h3>
                        <p>JustCode's docstring auto-comment feature handles the description of various JavaScript function types, including function expressions, arrow functions, and regular functions. This automatic documentation ensures clarity and consistency in your codebase</p>
                    </div>
                    <div className='videoBloc'>
                      <img
                      src="https://res.cloudinary.com/dmrglssqn/image/upload/f_auto,q_auto/upnizmta2txlnljhzscp"
                      className='images'
                    ></img>
                  </div>
                </div>
                <div className="bloc">
                      <div className='videoBloc'>
                      <video
                        src="https://res.cloudinary.com/dmrglssqn/video/upload/f_auto:video,q_auto/eaoujp1r04sfoolrj3zf"
                        className='videos'
                        autoPlay
                        muted
                        controls={false}
                        loop
                      ></video>
                      </div>
                    <div className="blocText">
                        <h3>Step 2: Generate comments</h3>
                        <p>JustCode simplifies the commenting process. Writing comments is crucial for team collaboration, but it can be time-consuming. With JustCode, you can efficiently generate comments, allowing your team to allocate time to more important coding tasks.</p>
                    </div>
                </div>
                <div className="bloc">
                    <div className="blocText">
                        <h3>Step 3: Generate website documentation</h3>
                        <p>JustCode takes the generated comments a step further by enabling the creation of website documentation. This means you can effortlessly convert your code comments into a structured website documentation format. The result is a well-organized and accessible documentation without the need for additional effort</p>
                    </div>
                    <div className='videoBloc'>
                      <video
                      src="https://res.cloudinary.com/dmrglssqn/video/upload/f_auto:video,q_auto/ioqkcdxzez99aybtqhsc"
                      className='videos'
                      autoPlay
                      muted
                      controls={false}
                      loop
                    ></video>
                  </div>
                </div></>
            } 

            {
              !premiumExplanation && 
                <><div className="bloc">
                    <div className="blocText">
                        <h3>Single line comment</h3>
                        <p>Simplify your coding experience with JustCode's single-line comment functionality. As you start typing a comment, JustCode takes the guesswork out of it by suggesting relevant comments based on the next line. This simplyfies the commenting process, making it more intuitive and less time-consuming.</p>
                    </div>
                    <div className='videoBloc'>
                      <video
                      src="https://res.cloudinary.com/dmrglssqn/video/upload/f_auto:video,q_auto/pnhd5ww3oeuc8v2q1pep"
                      className='videos'
                      autoPlay
                      muted
                      controls={false}
                      loop
                    ></video>
                  </div>
                </div></>
            } 
          </div>

          <div className="feedback">
              <h2>Send a feedback</h2>
              <p>Any constructive feedback will be greatly appreciated !</p>
              { thanksReport && <p className="feedbackThanks">Your report has been submitted and will be checked, thank you for supporting!</p> }
              <form className="form" onSubmit={handleFeedbackSubmit}>
                <InputBar id="name" placeholder="Enter your name, e.g. Michael Scott" label="Name" />
                <InputBar id="text" placeholder="Feedback text..." label="Feedback" />
                <input type="submit" title="Send" className="button" value="Send" disabled={thanksReport}/>
              </form>
          </div>
      </div>
    </div>
  )
}
