'use client';
import React, { useState } from 'react';
import './globals.css'
import BetaPage from './betaPage';
import NavBar from './components/NavBar';
import LandingPage from './pages/LandingPage';

export default function Home() {
  
  return (
    <div className='main'>
      <NavBar/>
      <LandingPage/>
    </div>
  )
}
