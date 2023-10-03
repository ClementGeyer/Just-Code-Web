'use client';
import React, { useState } from 'react';
import '../styles/globals.css';
import { cancelSubscription } from '../api';

export default function CancelSubscriptionButton(sessionUser: any) {

    return(
        <div className="buttonWrap">
            <button onClick={() => cancelSubscription(sessionUser).then(response => {
                if(response) {
                    window.location.href = response
                }
            })} className="button red">Cancel subscription</button>
        </div>
    )
}