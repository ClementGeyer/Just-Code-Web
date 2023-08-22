'use client';
import React, { useState } from 'react';
import './globals.css'
import './betaPage.css'
import Image from 'next/image';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import logo from './images/logo.png'
import { createUser } from './api'

export default function BetaPage() {

  const [email, setEmail] = useState('');
  const [hasSigned, setHasSigned] = useState(false);
  
  function isEmail(email: string) {
    // Regular expression pattern for email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
    // Test the email against the pattern and return the result
    return emailPattern.test(email);
  }

  async function getEmail() {
    let ismail = isEmail(email)
    if(ismail){
      await createUser(email);
      setHasSigned(true);
    }
  }
  
  return (
    <div className='betaPage'>
      <div className='logo'>
        <Image src={logo} alt="logo"/>
      </div>

      <div className='header'>
        <h1 className='title'>JustCode AI extension coming soon...</h1>
        <p className='desc'>Sign up here to get the latest news</p>
      </div>

      { !hasSigned ?
        <div className='mail'>
          <div className='mail-input-container'>
            <input type='mail' className='mail-input' placeholder='example@xyz.com' onChange={(e) => setEmail(e.target.value)} />
            <div className='mail-logo' onClick={getEmail}>
              <FontAwesomeIcon icon={faEnvelope} color='#00ADB5' className='mail-icon' cursor="pointer"/>
            </div>
          </div>
        </div> : 
          <div>
            <p className='thanks'>Thank you! You will be the first to know about JustCode release </p>
          </div>
        }

      <div className='video-example'>
      <video loop autoPlay muted src={require("./videos/example.mp4")}/>
      </div>
    </div>
  )
}
