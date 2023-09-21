'use client';
import React, { useState } from 'react';
import '../styles/globals.css';
import '../styles/InputBar.css';
import { activateFreeTrial } from '../api';

export default function ActivateFreeTrialButton(sessionUser: any) {

    return(
        <div className="buttonWrap">
            <button onClick={() => activateFreeTrial(sessionUser)} className="button blue">Activate 15 days free trial !</button>
        </div>
    )
}