import React from 'react'
import '../Search/Search.css'

const Search = () => {
  return (
    <div className='search'>
      <div className="searchForm">
        <input type="text" placeholder='Find a user'/>
      </div>
      <div className="userChat">
        <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Jane" />
        <div className="userChatInfo">
            <span>June</span>
        </div>
      </div>
    </div>
  )
}

export default Search
