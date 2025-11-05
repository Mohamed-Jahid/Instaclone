import React from 'react'

function Sidebar() {
  return (

    <div className='m-3'>
        <div className=' position-fixed d-flex flex-column gap-3'>
            <img className = "logo-text" src="https://logos-world.net/wp-content/uploads/2020/04/Instagram-Logo-2013-2015.png" alt="" />
            <div><i className="bi bi-house-door-fill"></i>Home</div>
            <div><i className="bi bi-search-heart-fill"></i>Search</div>
            <div><i className="bi bi-compass-fill"></i>Explore</div>
            <div><i className="bi bi-camera-reels-fill"></i>Reels</div>
            <div><i className="bi bi-chat-fill"></i>Messages</div>
            <div><i className="bi bi-bell-fill"></i>Notifications</div>
            <div><i className="bi bi-person-circle"></i>Profile</div>
        </div>
        <div className= 'position-fixed bottom-0 d-flex flex-column gap-3 mb-3'>
            <div><i className="bi bi-threads-fill"></i>Threads</div>
            <div><i className="bi bi-three-dots"></i>More</div>
        </div>
      
    </div>
   
  )
}

export default Sidebar