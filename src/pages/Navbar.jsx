import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <>
    <nav className="navbar navbar-expand-lg navbar-dark"
      style={{
        background: "linear-gradient(90deg, #141e30, #243b55)",
        padding: "10px 20px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.3)"
      }}
    >

  <a className="navbar-brand" href="#"
    style={{
      fontWeight: "bold",
      fontSize: "22px",
      color: "#00ffd5",
      letterSpacing: "1px"
    }}
  >
    🚀 TaskAPP
  </a>

  <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent">
    <span className="navbar-toggler-icon"></span>
  </button>

  <div className="collapse navbar-collapse" id="navbarSupportedContent">
    <ul className="navbar-nav mr-auto" style={{gap:"10px"}}>
      
      <li className="nav-item">
        <NavLink 
          to="/tasks" 
          className="nav-link"
          style={{
            color:"#ffffff",
            padding:"6px 12px",
            borderRadius:"8px",
            transition:"0.3s"
          }}
          onMouseEnter={(e)=>e.target.style.background="#00ffd5"}
          onMouseLeave={(e)=>e.target.style.background="transparent"}
        >
          📋 Tasks
        </NavLink>
      </li>

      <li className="nav-item">
         <NavLink 
           to="/users" 
           className="nav-link"
           style={{
            color:"#ffffff",
            padding:"6px 12px",
            borderRadius:"8px",
            transition:"0.3s"
           }}
           onMouseEnter={(e)=>e.target.style.background="#00ffd5"}
           onMouseLeave={(e)=>e.target.style.background="transparent"}
         >
           👤 Users
         </NavLink>
      </li>

      <li className="nav-item">
         <NavLink 
           to="/taskBot" 
           className="nav-link"
           style={{
            color:"#ffffff",
            padding:"6px 12px",
            borderRadius:"8px",
            transition:"0.3s"
           }}
           onMouseEnter={(e)=>e.target.style.background="#00ffd5"}
           onMouseLeave={(e)=>e.target.style.background="transparent"}
         >
           🤖 TaskBot
         </NavLink>
      </li>
      
    </ul>
  </div>
</nav>  
    </>
  )
}

export default Navbar