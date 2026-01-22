import React from 'react'
import "../Chat/Chat.css"
import Camera from '../../assets/Camera.png'
import Add from '../../assets/Add.png'
import More from '../../assets/More.png'
import Messages from '../Messages/Messages'
import Input from '../Input/Input'

const Chat = () => {
  return (
    <div className='chat'>
      <div className='chatInfo'>
        <span>June</span>
        <div className="chatIcons">
          <img src={Camera} alt="" />
          <img src={Add} alt="" />
          <img src={More} alt="" />
        </div>
      </div>
        <Messages/>
        <Input/>
    </div>
  )
}

export default Chat
