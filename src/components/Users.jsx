import axios from 'axios';
import React, { useState } from 'react'

const Users = () => {
  const userAPI="http://localhost:5000/users";
  const [user,setUser]= useState({});
  const [loginData,setLoginData] = useState({});
  const [isLogin, setIsLogin] = useState(false);

  const handleChange = (e)=>{
       setUser({...user,[e.target.name]:e.target.value});
  }

  const handleLogin = (e)=>{
       setLoginData({...loginData,[e.target.name]:e.target.value});
  }

  const loginSubmit =async(e)=>{
      e.preventDefault();
      console.log(loginData);

      try{
        let response = await axios.get(`${userAPI}?email=${loginData.email1}&pass1=${loginData.pass2}`);
        response = response.data[0];
        console.log(response);

        if(!response){
          alert("Invalid username or Password");
        }else{
           alert("Welcome "+response.name);
           localStorage.setItem("USER-ID",response.id);
           localStorage.setItem("USER",response.name);
           window.location.href="/tasks";
        }
      }catch(error){
        console.log(error);
      }
  };

  const handleSubmit =async(e)=>{
    e.preventDefault();

    console.log(user);
    try{
       let response = await axios.post(userAPI,user);
       if(!response.data){
          alert("Unable to Signup");
       }else{
          alert("User Signup Successfull");
       }
    }catch(error){
         console.log(error);
    }
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #667eea, #764ba2)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px"
    }}>

      <div className='container'>
  <div className="row justify-content-center">
    <div className="col-lg-5">

      <div style={{
        background: "rgba(255,255,255,0.9)",
        padding: "30px",
        borderRadius: "15px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
      }}>

        {/* TITLE */}
        <h4 style={{
          color: isLogin ? "#2b6cb0" : "#4c51bf",
          fontWeight: "bold",
          marginBottom: "20px"
        }}>
          {isLogin ? "🔐 Sign In" : "📝 Sign Up"}
        </h4>

        {/* FORM SWITCH */}
        {isLogin ? (

          /* ================= LOGIN ================= */
          <form onSubmit={loginSubmit}>
            <div className="form-group mb-3">
              <label>Email</label>
              <input type="email" name="email1"
                className='form-control'
                onChange={handleLogin} required />
            </div>

            <div className="form-group mb-3">
              <label>Password</label>
              <input type="password" name="pass2"
                className='form-control'
                onChange={handleLogin} required />
            </div>

            <button className="btn w-100"
              style={{
                background:"#2b6cb0",
                color:"#fff",
                borderRadius:"10px",
                fontWeight:"bold"
              }}>
              Login
            </button>

            {/* SWITCH LINK */}
            <p style={{textAlign:"center", marginTop:"10px"}}>
              New user?{" "}
              <span
                style={{color:"#667eea", cursor:"pointer", fontWeight:"bold"}}
                onClick={()=>setIsLogin(false)}
              >
                Signup here
              </span>
            </p>
          </form>

        ) : (

          /* ================= SIGNUP ================= */
          <form onSubmit={handleSubmit}>
            <div className="form-group mb-3">
              <label>Name</label>
              <input type="text" name='name' required
                className='form-control'
                onChange={handleChange} />
            </div>

            <div className="form-group mb-3">
              <label>Email</label>
              <input type="email" name="email" required
                className='form-control'
                onChange={handleChange} />
            </div>

            <div className="form-group mb-3">
              <label>Password</label>
              <input type="password" name="pass1" required
                className='form-control'
                onChange={handleChange} />
            </div>

            <button className="btn w-100"
              style={{
                background:"#667eea",
                color:"#fff",
                borderRadius:"10px",
                fontWeight:"bold"
              }}>
              Register
            </button>

            {/* SWITCH LINK */}
            <p style={{textAlign:"center", marginTop:"10px"}}>
              Already have an account?{" "}
              <span
                style={{color:"#2b6cb0", cursor:"pointer", fontWeight:"bold"}}
                onClick={()=>setIsLogin(true)}
              >
                Login here
              </span>
            </p>
          </form>

        )}

      </div>
    </div>
  </div>
</div>

    </div>
  )
}

export default Users