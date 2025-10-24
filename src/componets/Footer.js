// import { useState } from "react"

// export default function Footer()
// {
//    const [email, setemail]= useState("")



//    const handlesubmit=async ()=>{
//     const formdata=JSON.stringify({
//         "email":email,
  
//   });
  
//     try{
//       const reponse=await fetch("http://localhost:5000/api/insertsubscribe",{
//         headers:{'Content-Type':'application/json'},
//         method:'post',
//         body: formdata,
//       }
//     )
//     if(reponse.ok){
//       alert('Form submitted')
//     }
//     else{
//       alert('Error')
//     }
//     }
//     catch(error){

//       console.log(error)
//     }
//     console.log(formdata)
//   }
  
  
  
  
//       return(

//         <>
       


//   <div class="row mt-5 " id="footer">
//     <div class="col-lg-3 text-white" >

//       <h5 class="mt-5 mx-5 ">Sign up to get 10% off your first order and stay up to date on the latest product releases,
//         special offers and News</h5>
//       <input type="Email" class="form-control mx-5 mt-4 black " placeholder="Enter email" required onChange={(e)=>setemail(e.target.value)} />
//       <button type="button" class="btn btn-secondary mt-3 mx-5 mb-5" onClick={handlesubmit}>Subcribe</button>
//     </div>
//     <div class="col-lg-3 text-white mt-5 mx-5 px-5 mb-5">
//       <h6>SHOP</h6>
//           <h6 class="mt-3">FAQ</h6>
//               <h6 class="mt-3">SHIPPING</h6>
//               <h6 class="mt-3">RETURNS</h6>
//               <h6 class="mt-3">CAREERS</h6>
//               <h6 class="mt-3">TERMS & CONDITIONS</h6>
//               <h6 class="mt-3">PRIVACY POLICY</h6>
//     </div>
//     <div class="col-lg-4 text-white mb-5">
//       <p class="mt-5 ">f you have any questions regarding your order, products or <br/>our service, please contact our
//         customer service.</p>
//       <p class="">MODAY-FRIDAY-10:00-6:00PM</p>
//       <p class="">PHONE - +723-543-6524</p>
//       <p class="">EMAIL - LUCKY2005@GMAIL.COM</p>
//       <p class="">ADDRESS -6001. STREET.LIVETOWN</p>
//        <i class="bi bi-facebook " ></i>
//       <i class="bi bi-instagram m-5" ></i>
//       <i class="bi bi-google"></i>
    

       
//     </div>

  
//   </div>






// </>
//     )
// }
// import { useState } from "react";

// export default function Footer() {
//   const [email, setEmail] = useState("");

//   const handleSubmit = async () => {
//     const formdata = JSON.stringify({ email });

//     try {
//       const response = await fetch("http://localhost:5000/api/insertsubscribe", {
//         headers: { "Content-Type": "application/json" },
//         method: "POST",
//         body: formdata,
//       });

//       if (response.ok) {
//         alert("✅ Subscribed successfully!");
//         setEmail("");
//       } else {
//         alert("❌ Something went wrong!");
//       }
//     } catch (error) {
//       console.log(error);
//       alert("⚠️ Server Error!");
//     }
//   };

//   return (
//     <footer className="bg-black text-white pt-5 pb-4">
//       <div className="container">
//         <div className="row">
//           {/* Newsletter Section */}
//           <div className="col-lg-4 mb-4 p-3 m-3 ">
//             <h5 className="fw-bold mb-3">
//               Sign up to get 10% off your first order and stay updated with
//               latest offers & news
//             </h5>
//             <div className="d-flex">
//               <input
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 className="form-control me-2"
//                 placeholder="Enter your email"
//                 required
//               />
//               <button
//                 className="btn btn-outline-light "
//                 type="button"
//                 onClick={handleSubmit}
//               >
//                 Subscribe
//               </button>
//             </div>
//           </div>

//           {/* Links Section */}
//           <div className="col-lg-3 mb-4">
//             <h6 className="fw-bold mb-3">SHOP</h6>
//             <ul className="list-unstyled">
//               <li className="mb-2"><a href="#" className="text-white text-decoration-none">FAQ</a></li>
//               <li className="mb-2"><a href="#" className="text-white text-decoration-none">Shipping</a></li>
//               <li className="mb-2"><a href="#" className="text-white text-decoration-none">Returns</a></li>
//               <li className="mb-2"><a href="#" className="text-white text-decoration-none">Careers</a></li>
//               <li className="mb-2"><a href="#" className="text-white text-decoration-none">Terms & Conditions</a></li>
//               <li className="mb-2"><a href="#" className="text-white text-decoration-none">Privacy Policy</a></li>
//             </ul>
//           </div>

//           {/* Contact Section */}
//           <div className="col-lg-4 mb-4">
//             <h6 className="fw-bold mb-3">CUSTOMER SERVICE</h6>
//             <p>If you have any questions regarding your order or our service, contact us:</p>
//             <p className="mb-1">📅 Mon - Fri : 10:00 AM - 6:00 PM</p>
//             <p className="mb-1">📞 +723-543-6524</p>
//             <p className="mb-1">📧 lucky2005@gmail.com</p>
//             <p className="mb-3">📍 6001 Street, Livetown</p>

//             {/* Social Icons */}
//             <div>
//               <a href="#" className="text-white me-3 fs-4"><i className="bi bi-facebook"></i></a>
//               <a href="#" className="text-white me-3 fs-4"><i className="bi bi-instagram"></i></a>
//               <a href="#" className="text-white fs-4"><i className="bi bi-google"></i></a>
              
//             </div>
//           </div>
//         </div>

//         <hr className="border-secondary" />
//         <div className="text-center">
//           <p className="mb-0">© {new Date().getFullYear()} Your Company. All rights reserved.</p>
//         </div>
//       </div>
//     </footer>
//   );
// }
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubmit = async () => {
    const formdata = JSON.stringify({ email });

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/insertsubscribe`, {
        headers: { "Content-Type": "application/json" },
        method: "POST",
        body: formdata,
      });

      if (response.ok) {
        alert("✅ Subscribed successfully!");
        setEmail("");
      } else {
        alert("❌ Something went wrong!");
      }
    } catch (error) {
      console.log(error);
      alert("⚠️ Server Error!");
    }
  };

  return (
    <footer className="bg-black text-white pt-5 pb-4">
      <div className="container">
        <div className="row">
          {/* Newsletter Section */}
          <div className="col-lg-4 mb-4">
            <h5 className="fw-bold mb-3">
              Sign up to get 10% off your first order and stay updated with
              latest offers & news
            </h5>
            <div className="d-flex">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-control me-2"
                placeholder="Enter your email"
                required
              />
              <button
                className="btn btn-outline-light"
                type="button"
                onClick={handleSubmit}
              >
                Subscribe
              </button>
            </div>
          </div>

          {/* Links Section */}
          <div className="col-lg-3 mb-4">
            <h6 className="fw-bold mb-3">SHOP</h6>
            <ul className="list-unstyled">
              <li className="mb-2"><a href="#" className="text-white text-decoration-none">FAQ</a></li>
              <li className="mb-2"><a href="#" className="text-white text-decoration-none">Shipping</a></li>
              <li className="mb-2"><a href="#" className="text-white text-decoration-none">Returns</a></li>
              <li className="mb-2"><a href="#" className="text-white text-decoration-none">Careers</a></li>
              <li className="mb-2"><a href="#" className="text-white text-decoration-none">Terms & Conditions</a></li>
              <li className="mb-2"><a href="#" className="text-white text-decoration-none">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Contact Section */}
          <div className="col-lg-4 mb-4">
            <h6 className="fw-bold mb-3">CUSTOMER SERVICE</h6>
            <p>If you have any questions regarding your order or our service, contact us:</p>
            <p className="mb-1">📅 Mon - Fri : 10:00 AM - 6:00 PM</p>
            <p className="mb-1">📞 +723-543-6524</p>
            <p className="mb-1">📧 lucky2005@gmail.com</p>
            <p className="mb-3">📍 6001 Street, Livetown</p>

            {/* Social Icons + Admin Login */}
            <div>
              <a href="#" className="text-white me-3 fs-4"><i className="bi bi-facebook"></i></a>
              <a href="#" className="text-white me-3 fs-4"><i className="bi bi-instagram"></i></a>
              <a href="#" className="text-white me-3 fs-4"><i className="bi bi-google"></i></a>

              {/* 🔑 Admin Login Link */}
              {/* <Link to="/Signup" className="text-white fs-4">
                <i className="bi bi-person-fill ms-3"></i>
              </Link> */}
                <Link to="/login" className="text-white fs-4">
                <i className="bi bi-person-fill ms-3"></i>
              </Link>
            </div>
          </div>
        </div>

        <hr className="border-secondary" />
        <div className="text-center">
          <p className="mb-0">© {new Date().getFullYear()} Your Company. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
