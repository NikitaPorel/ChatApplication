import React from 'react'
import "../Input/Input.css";
import attach from "../../assets/attach.png"

const Input = () => {
  return (
    <div className='input'>
      <input type="text" placeholder='Type something...'/>
      <div className='send'>
        <img src={attach} alt={attach} />
        <input type="file" style={{display:"none"}} id="file"/>
        <label htmlFor="file">
          <img src="" alt="" />
        </label>
        <button>Send</button>
      </div>
    </div>
  )
}

export default Input
