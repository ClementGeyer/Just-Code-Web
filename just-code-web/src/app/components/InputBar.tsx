'use client';
import React, { useState } from 'react';
import '../styles/globals.css';
import '../styles/InputBar.css';

export default function InputBar({id, placeholder, label}: any) {

    return(
        <div className="Wrapper">
            <div className="Input">
                <input type="text" id={id} className="Input-text" placeholder={placeholder} required/>
                <label className="Input-label">{label}</label>
            </div>
        </div>
    )
}