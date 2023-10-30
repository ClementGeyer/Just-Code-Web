'use client';
import React, { useState } from 'react';
import InputBar from './components/InputBar';
import { sendFeedback } from './api';
import './styles/globals.css'
import './styles/LandingPage.css'
import {Cloudinary} from "@cloudinary/url-gen";

export default function Home() {
  
  const cld = new Cloudinary({cloud: {cloudName: 'dmrglssqn'}});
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
                  <h1>Spend Less Time Commenting, More Time Innovating</h1>
                  <p>Simplify Your Workflow, let AI Handle Your Comments</p>
                  <ul>
                      <li>Boost Your Efficiency</li>
                      <li>Accurate comments</li>
                      <li>Generate JSDoc documentation website</li>
                  </ul>
                  <button className='button'>Download</button>
              </div>
              <div className='videoBloc mainvideo'>
                <video
                  src="https://res.cloudinary.com/dmrglssqn/video/upload/f_auto:video,q_auto/rxv9ygvqxnxlvejggt6f"
                  className='videos'
                  autoPlay
                  muted
                  controls={false}
                  loop
                ></video>
              </div>
          </div>

          <div className="jsdocShowcaseBloc">
            <h1 className='jsdocShowcaseTitle'>Features</h1>
              <div className="bloc">
                  <div className="blocText">
                      <h1>JSDoc compatible comments</h1>
                      <p>Generating comments with JustCode allows you to visualize your documentation as a website in no time without even thinking about your comments !</p>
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
              </div>
              <div className="bloc">
                    <div className='videoBloc'>
                    <video
                      src="https://res.cloudinary.com/dmrglssqn/video/upload/f_auto:video,q_auto/lbi9vqaawslggmgtsgvb"
                      className='videos'
                      autoPlay
                      muted
                      controls={false}
                      loop
                    ></video>
                    </div>
                  <div className="blocText blocText-reverse">
                      <h1 className="h1-reverse">Gain efficiency without giving up on documentation</h1>
                      <p>Writing comments helps a lot when you’re working in a team but are time consuming and can be easily delegated to an AI ! </p>
                  </div>
              </div>
          </div>


          <div className="feedback">
              <h1>Send a feedback</h1>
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
