// import { Link } from "react-router-dom";
// import { NavLink } from "react-router-dom";
// import { useLocation } from "react-router-dom";
// import { NavHashLink } from "react-router-hash-link";
// export default function Header1() {

//      const location = useLocation();

//   // Map URL paths to readable page names
//   const pageTitles = {
//     "/": "Home",
//     "/about": "About Us",
//     "/blog": "Blog",
//     "/services": "Our Services",
//     "/servicedetails": "Our Services",
//     "/contact": "Contact Us"
//   };

//   // Get title based on current path
//   const currentTitle = pageTitles[location.pathname] || "Page Not Found";
//   return (
//     <>
    

//       <div class=" sticky-top bgnav">
//         <nav class="navbar navbar-expand-lg navbar-dark">
//           <div class="container-fluid">
//             <div
//               class="collapse navbar-collapse justify-content-center"
//               id="navbarSupportedContent"
//             >
//               <ul class="navbar-nav ">
//                 <li><form class="d-flex px-5 mx-5" role="search">
//                 <div className="position-relative">
//                   <input
//                     class="form-control me-2"
//                     type="search"
//                     placeholder="Search"
//                     aria-label="Search"
//                   />

//                   <button class="btn" id="searchbtn" type="submit">
//                     <i class="bi bi-search"></i>
//                   </button>
//                 </div>
//               </form>  </li>
//                 <li class="nav-item">
//                   <h5 class="px-4">
                    
                    
//                     <NavLink
                    

//                       className={({ isActive }) =>
//                         isActive ? "nav-link active" : "nav-link"
//                       }
//                       aria-current="page"
//                       to="/"
//                     >
                       

//                       HOME
//                     </NavLink>
//                   </h5>
//                 </li>
//                 <li class="nav-item">
//                   <h5 class="px-4">
//                     {" "}
//                     <NavLink
//                       className={({ isActive }) =>
//                         isActive ? "nav-link active" : "nav-link"
//                       }
//                       aria-current="page"
//                       to="/about"
//                     >
//                       ABOUT
//                     </NavLink>
//                   </h5>
//                 </li>
//                 <li class="nav-item">
//                   <h5 class="px-4">
//                     {" "}
//                     <NavLink
//                       className={({ isActive }) =>
//                         isActive ? "nav-link active" : "nav-link"
//                       }
//                       aria-current="page"
//                       to="/blog"
//                     >
//                       BLOG
//                     </NavLink>
//                   </h5>
//                 </li>
//                 <li class="nav-item">
//                   <h5 class="px-4">
//                     {" "}
//                     <NavHashLink
//                       className={({ isActive }) =>
//                         isActive ? "nav-link active" : "nav-link"
//                       }
//                       aria-current="page"
//                       smooth to="/#services"
//                     >
//                       SERVICES
//                     </NavHashLink>
//                   </h5>
//                 </li>

              
//                 <li class="nav-item">
//                   <h5 class="px-4">
//                     {" "}
//                     <NavLink
//                       className={({ isActive }) =>
//                         isActive ? "nav-link active" : "nav-link"
//                       }
//                       aria-current="page"
//                       to="/contact"
//                     >
//                       CONTACT
//                     </NavLink>
//                   </h5>

//                   {/* <h5 class="px-4"> <a class="nav-link disabled" aria-disabled="true">
//                   CONTACT
//                 </a></h5> */}
//                 </li>
//               </ul>

           

//             </div>
//           </div>

          
//            <a class="navbar-brand text-center" href="#">
//             <img src={require('../images/circlelogo.png')} width="33%" />
//            </a>
//     <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
//       <span class="navbar-toggler-icon"></span>
//     </button>
//         </nav>
//       </div>
//       <section className="backimages p-3">
//       <div className="pageheader p-3  text-center">
//         <h1>{currentTitle}</h1>
//       </div>



//       </section>
//     </>
//   );
// }
// import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
// import { NavHashLink } from "react-router-hash-link";
// import { useState, useEffect } from "react";

// export default function Header1() {
//   const location = useLocation();
//   const navigate = useNavigate();
  
//   const [userInfo, setUserInfo] = useState(null);
//   const [userId, setUserId] = useState("");

//   useEffect(() => {
//     const info = localStorage.getItem("userInfo");
//     if (info) {
//       const parsed = JSON.parse(info);
//       setUserInfo(parsed);
//       setUserId(parsed._id); // Adjust if your ID key is different
//     }
//   }, []);

//   const logoutHandler = () => {
//     localStorage.removeItem("userInfo");
//     setUserInfo(null);
//     navigate("/login"); // redirect after logout
//   };

//   // Map URL paths to readable page names
//   const pageTitles = {
//     "/": "Home",
//     "/about": "About Us",
//     "/blog": "Blog",
//     "/services": "Our Services",
//     "/servicedetails": "Our Services",
//     "/contact": "Contact Us"
//   };

//   const currentTitle = pageTitles[location.pathname] || "Page Not Found";

//   return (
//     <>
//       <div className="sticky-top bgnav">
//         <nav className="navbar navbar-expand-lg navbar-dark">
//           <div className="container-fluid">
//             <div
//               className="collapse navbar-collapse justify-content-center"
//               id="navbarSupportedContent"
//             >
//               <ul className="navbar-nav">
//                 {/* Search Form */}
//                 <li>
//                   <form className="d-flex px-5 mx-5" role="search">
//                     <div className="position-relative">
//                       <input
//                         className="form-control me-2"
//                         type="search"
//                         placeholder="Search"
//                         aria-label="Search"
//                       />
//                       <button className="btn" id="searchbtn" type="submit">
//                         <i className="bi bi-search"></i>
//                       </button>
//                     </div>
//                   </form>
//                 </li>

//                 {/* Navigation Links */}
//                 <li className="nav-item px-4">
//                   <NavLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/">HOME</NavLink>
//                 </li>
//                 <li className="nav-item px-4">
//                   <NavLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/about">ABOUT</NavLink>
//                 </li>
//                 <li className="nav-item px-4">
//                   <NavLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/blog">BLOG</NavLink>
//                 </li>
//                 <li className="nav-item px-4">
//                   <NavHashLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} smooth to="/#services">SERVICES</NavHashLink>
//                 </li>
//                 <li className="nav-item px-4">
//                   <NavLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/contact">CONTACT</NavLink>
//                 </li>

//                 {/* 👤 User Section */}
//                 {userInfo ? (
//                   <>
//                     <li className="nav-item px-2">
//                       <Link className="nav-link text-white" onClick={logoutHandler}>
//                         Logout
//                       </Link>
//                     </li>
//                     <li className="nav-item px-2">
//                       <Link className="nav-link text-white" to={`/MyOrders/${userId}`}>
//                         My Orders
//                       </Link>
//                     </li>
//                     <li className="nav-item px-2">
//                       <Link className="nav-link text-white" to={`/CartPage/${userId}`}>
//                         <i className="fa fa-shopping-cart"></i>
//                       </Link>
//                     </li>
//                   </>
//                 ) : (
//                   <li className="nav-item px-2">
//                     <Link className="nav-link" to="/signup">
//                       <i className="fa fa-user"></i>
//                     </Link>
//                   </li>
//                 )}
//               </ul>
//             </div>

//             {/* Logo & Toggler */}
//             <a className="navbar-brand text-center" href="#">
//               <img src={require('../images/circlelogo.png')} width="33%" />
//             </a>
//             <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
//               <span className="navbar-toggler-icon"></span>
//             </button>
//           </div>
//         </nav>
//       </div>

//       {/* Page Header */}
//       <section className="backimages p-3">
//         <div className="pageheader p-3 text-center">
//           <h1>{currentTitle}</h1>
//         </div>
//       </section>
//     </>
//   );
// }

import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { NavHashLink } from "react-router-hash-link";
import { useState, useEffect } from "react";

export default function Header1() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const [userInfo, setUserInfo] = useState(null);
  const [userId, setUserId] = useState("");

  useEffect(() => {
    const info = localStorage.getItem("userInfo");
    if (info) {
      const parsed = JSON.parse(info);
      setUserInfo(parsed);
      setUserId(parsed._id); // Adjust if your ID key is different
    }
  }, []);

  const logoutHandler = () => {
    localStorage.removeItem("userInfo");
    setUserInfo(null);
    navigate("/login"); // redirect after logout
  };

  // Map URL paths to readable page names
  const pageTitles = {
    "/": "Home",
    "/about": "About Us",
    "/blog": "Blog",
    "/services": "Our Services",
    "/servicedetails": "Our Services",
    "/contact": "Contact Us"
  
  };

  const currentTitle = pageTitles[location.pathname] || "Page Not Found";

  return (
    <>
      <div className="sticky-top bgnav">
        <nav className="navbar navbar-expand-lg navbar-dark">
          <div className="container-fluid">
            <div
              className="collapse navbar-collapse justify-content-center"
              id="navbarSupportedContent"
            >
              <ul className="navbar-nav">
                {/* Search Form */}
                <li>
                  <form className="d-flex px-5 mx-5" role="search">
                    <div className="position-relative">
                      <input
                        className="form-control me-2"
                        type="search"
                        placeholder="Search"
                        aria-label="Search"
                      />
                      <button className="btn" id="searchbtn" type="submit">
                        <i className="bi bi-search"></i>
                      </button>
                    </div>
                  </form>
                </li>

                {/* Navigation Links */}
                <li className="nav-item px-4">
                  <NavLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/">HOME</NavLink>
                </li>
                <li className="nav-item px-4">
                  <NavLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/about">ABOUT</NavLink>
                </li>
                <li className="nav-item px-4">
                  <NavLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/blog">BLOG</NavLink>
                </li>
                <li className="nav-item px-4">
                  <NavHashLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} smooth to="/#services">SERVICES</NavHashLink>
                </li>
                <li className="nav-item px-4">
                  <NavLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to="/contact">CONTACT</NavLink>
                </li>

                {/* 👤 User Section */}
                {userInfo ? (
                  <>
                    <li className="nav-item px-2">
                      <Link className="nav-link text-white" onClick={logoutHandler}>
                        Logout
                      </Link>
                    </li>
                    <li className="nav-item px-2">
                      <Link className="nav-link text-white" to={`/MyOrders/${userId}`}>
                        My Orders
                      </Link>
                    </li>
                    <li className="nav-item px-2">
                      <Link className="nav-link text-white" to={`/CartPage/${userId}`}>
                        <i className="fa fa-shopping-cart"></i>
                      </Link>
                    </li>
                  </>
                ) : (
                  <li className="nav-item px-2">
                    <Link className="nav-link" to="/signup">
                      <i className="fa fa-user"></i>
                    </Link>
                  </li>
                )}
              </ul>
            </div>

            {/* Logo & Toggler */}
            <a className="navbar-brand text-center" href="#">
              <img src={require('../images/circlelogo.png')} width="33%" />
            </a>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon"></span>
            </button>
          </div>
        </nav>
      </div>

      {/* Page Header */}
      <section className="backimages p-3">
        <div className="pageheader p-3 text-center">
          <h1>{currentTitle}</h1>
        </div>
      </section>
    </>
  );
}
