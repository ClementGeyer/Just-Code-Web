'use client';
import React, { useState } from 'react';
import '../styles/globals.css';
import { activateFreeTrial } from '../api';

export default function ActivateFreeTrialButton(sessionUser: any) {

    return(
        <div className="buttonWrap">
            <button onClick={() => activateFreeTrial(sessionUser).then(response => {
                if(response) {
                    window.location.href = response
                }
            })} className="button blue">Activate 15 days free trial !</button>
        </div>
    )
}