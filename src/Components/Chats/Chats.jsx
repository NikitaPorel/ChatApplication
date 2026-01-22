import React from 'react'
import './Chats.css'

const Chats = () => {
  return (
    <div className='chats'>
      <div className='userChat'>
        <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Jane" />
        <div className='userChatInfo'>
            <span>John</span>
            <p>Hello</p>
        </div>
      </div>
      <div className='userChat'>
        <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Jane" />
        <div className='userChatInfo'>
            <span>John</span>
            <p>Hello</p>
        </div>
      </div>
      <div className='userChat'>
        <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Jane" />
        <div className='userChatInfo'>
            <span>John</span>
            <p>Hello</p>
        </div>
      </div>
    </div>
  )
}

export default Chats
