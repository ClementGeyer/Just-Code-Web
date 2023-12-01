'use client';
import React, { useState } from 'react';
import '../styles/globals.css';
import { cancelSubscription } from '../api';

/**
 * @module CancelSubscriptionButton
 * @type {React.FC}
 * @description This component renders a button that allows the user to cancel their subscription. When the button is clicked, it calls the `cancelSubscription` function with the `sessionUser` parameter. If the cancellation is successful, it redirects the user to the provided response URL.
 * 
 * @requires module:cancelSubscription
 * 
 * @param {any} sessionUser - The user object containing session information.
 * 
 * @example
 * <CancelSubscriptionButton sessionUser={sessionUser} />
 */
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