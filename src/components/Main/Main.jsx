import React from 'react'
import './Main.css'
import { assets } from '../../assets/assets'


const Main = () => {
  return (
    <div className='main'>
      <div className="nav">
        <p>Gemini</p>
        <img src={assets.user1_icon} alt="user_icon"  />
      </div>

      <div className="main-container">
        <div className="greet">
          <p><span>Hey,Nancy.</span></p>
          <p>How can I help you today</p>
        </div>

        <div className="cards">
          <div className="card">
            <p>Suggest beautiful places to see on an upcoming road trip</p>
            <img src={assets.compass_icon} alt="compass_icon" />
          </div>

          <div className="card">
            <p>Briefly summarize this concept:Fibonacci Heap</p>
            <img src={assets.bulb_icon} alt="bulb_icon" />
          </div>

          <div className="card">
            <p>Brainstorm team bonding activities for our work retreat</p>
            <img src={assets.message_icon} alt="message_icon" />
          </div>

          <div className="card">
            <p>Improve the readability of the following code</p>
            <img src={assets.code_icon} alt="code_icon" />
          </div>

        </div>

        <div className="main-bottom">
          <div className="search-box">
            <input type="text" placeholder='Enter a prompt here'/>
            <div>
              <img src={assets.gallery_icon} alt="gallery_icon" />
              <img src={assets.mic_icon} alt="mic_icon" />
              <img src={assets.send_icon} alt="send_icon" />
            </div>
          </div>
          <p className="bottom-info">
            Gemini is a large language model developed by DeepMind, designed to assist with a wide range of tasks through natural language understanding.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Main