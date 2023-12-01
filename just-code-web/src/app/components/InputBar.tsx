'use client';
import React, { useState } from 'react';
import '../styles/globals.css';
import '../styles/InputBar.css';

/**
 * @module InputBar
 * @type {React.FC}
 * @description This component renders an input bar with a label. It takes in three props: id, placeholder, and label. The id prop is used to set the id attribute of the input element. The placeholder prop is used to set the placeholder attribute of the input element. The label prop is used to set the text content of the label element.
 * 
 * @requires module:React
 * 
 * @example
 * <InputBar id="inputId" placeholder="Enter text" label="Input Label" />
 */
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