// import React, { useState } from 'react';
// import { useAuth } from '../AuthProvider';

// export default function Login() {


//     const [username,setuser]=useState("")
//     const [password,setpass]=useState("")
//       const auth = useAuth();
//     const handleSubmit=async(e)=>{
//       e.preventDefault();
//       if (username !==""&& password!==""){
//         const input={
//           email:username,

//           password:password
//         }
//         auth.loginAction(input);
//         return;
//       }
//       alert("please provide a vaild input")
//     }

  
    
  

//   return (
//     <>
//       <div className="container">
//         <div className="row" id="login">
//           <div className="col-lg-5">
//             <h5 className="text-center mb-5">LOGIN</h5>

//             <label htmlFor="username">USERNAME OR EMAIL ADDRESS*</label>
//             <input
//               type="text" placeholder="enter username" name="uname" required value={username} onChange={(e)=>setuser(e.target.value)}/>
            
          

//             <label htmlFor="password" className="mt-2">
//               PASSWORD*
//             </label>
//             <input
//               type="password"placeholder="enter password" name="paw" required value={password} onChange={(e)=>setpass(e.target.value)}/>
            
             
          

//             <div className="form-check mt-2">
//               <input type="checkbox" className="form-check-input" id="rememberMe" />
//               <label htmlFor="rememberMe" className="form-check-label mx-2">
//                 REMEMBER ME
//               </label>
//             </div>

//             <div className="d-grid">
//               <button type="button" onClick={handleSubmit} className="btn btn-danger mt-3">
//                 Login
//               </button>
//             </div>

//             <p className="mt-4 mx-5 px-4">
//               Not a member? <a href="register.html">Register</a>
//             </p>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

import React, { useState } from "react";
import { useAuth } from "../AuthProvider";

export default function Login() {
  const [username, setUser] = useState("");
  const [password, setPass] = useState("");
  const auth = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (username !== "" && password !== "") {
      const input = {
        email: username,
        password: password,
      };
      auth.loginAction(input);
      return;
    }
    alert("⚠️ Please provide a valid username & password");
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('data:image/jpeg;base64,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')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        className="card shadow-lg border-0 p-4"
        style={{
          maxWidth: "400px",
          width: "100%",
          borderRadius: "20px",
          background: "rgba(255, 255, 255, 0.15)",
          backdropFilter: "blur(12px)",
          color: "#fff",
        }}
      >
        <h3 className="text-center mb-3 fw-bold">Welcome Back 👋</h3>
        <p className="text-center mb-4 text-light small">
          Please login to continue
        </p>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="username" className="form-label fw-semibold">
              Username or Email
            </label>
            <input
              type="text"
              id="username"
              placeholder="Enter your username"
              className="form-control rounded-pill px-3"
              value={username}
              onChange={(e) => setUser(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label fw-semibold">
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              className="form-control rounded-pill px-3"
              value={password}
              onChange={(e) => setPass(e.target.value)}
              required
            />
          </div>

          <div className="d-flex justify-content-between align-items-center mb-3">
            <div className="form-check">
              <input
                type="checkbox"
                className="form-check-input"
                id="rememberMe"
              />
              <label htmlFor="rememberMe" className="form-check-label small">
                Remember Me
              </label>
            </div>
            <a href="#!" className="text-decoration-none small text-warning">
              Forgot Password?
            </a>
          </div>

          <div className="d-grid">
            <button
              type="submit"
              className="btn btn-warning rounded-pill fw-bold shadow-sm"
            >
              Login
            </button>
          </div>
        </form>

        <p className="text-center mt-4 mb-0 small">
          Not a member?{" "}
          <a href="register.html" className="fw-semibold text-warning">
            Register
          </a>
        </p>
      </div>
    </div>
  );
}
