'use client';
import './globals.css'
import { faEnvelope } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

const getEmail = () => {
  //Insert email into file
}

export default function Home() {
  return (
    <div className='main'>
      <div className='header'>
        <h1 className='title'>JustCode AI extension coming soon...</h1>
        <p className='desc'>Sign up here to get the latest news</p>
      </div>

      <div className='mail'>
        <div className='mail-input-container'>
          <input type='mail' className='mail-input' placeholder='example@xyz.com' />
          <div className='mail-logo' onClick={getEmail}>
            <FontAwesomeIcon icon={faEnvelope} color='#00ADB5' className='mail-icon' />
          </div>
        </div>
      </div>
    </div>
  )
}
