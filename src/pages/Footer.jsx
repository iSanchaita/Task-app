import React from 'react'

const Footer = () => {
  return (
    <>
      
<footer 
  className="text-center py-3"
  style={{
    background: "linear-gradient(90deg, #141e30, #243b55)",
    color: "#fff",
    marginTop: "30px",
    boxShadow: "0 -4px 10px rgba(0,0,0,0.3)"
  }}
>
  <div className="container">
    
    <p 
      className="mb-1"
      style={{
        fontWeight: "bold",
        letterSpacing: "1px",
        color: "#00ffd5"
      }}
    >
      © 2026 Your Company
    </p>

    <small>
      <a 
        href="#" 
        style={{
          color: "#fff",
          margin: "0 10px",
          textDecoration: "none",
          transition: "0.3s"
        }}
        onMouseEnter={(e)=>e.target.style.color="#00ffd5"}
        onMouseLeave={(e)=>e.target.style.color="#fff"}
      >
        Home
      </a> |

      <a 
        href="#" 
        style={{
          color: "#fff",
          margin: "0 10px",
          textDecoration: "none",
          transition: "0.3s"
        }}
        onMouseEnter={(e)=>e.target.style.color="#00ffd5"}
        onMouseLeave={(e)=>e.target.style.color="#fff"}
      >
        About
      </a> |

      <a 
        href="#" 
        style={{
          color: "#fff",
          margin: "0 10px",
          textDecoration: "none",
          transition: "0.3s"
        }}
        onMouseEnter={(e)=>e.target.style.color="#00ffd5"}
        onMouseLeave={(e)=>e.target.style.color="#fff"}
      >
        Contact
      </a>
    </small>

  </div>
</footer>

    </>
  )
}

export default Footer