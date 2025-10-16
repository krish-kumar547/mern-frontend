// import { Link } from "react-router-dom";
// import { NavLink } from "react-router-dom";
// import { NavHashLink } from "react-router-hash-link";
// export default function Header() {
//   return (
//     <>
    

//       <div class=" ">
//         <nav class="navbar navbar-expand-lg">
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
//                      smooth to="/#services"
//                     >
//                       SERVICES
//                     </NavHashLink>
//                   </h5>
//                 </li>

              
//                 <li class="nav-item">
//                   <h5 class="px-4">
//                     {" "}
//                     <NavLink className={({ isActive }) =>isActive ? "nav-link active" : "nav-link" } aria-current="page"to="/contact"
//  >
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
//             <img src={require('../images/circlelogo.png')} width="35%" />
//            </a>
//     <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
//       <span class="navbar-toggler-icon"></span>
//     </button>
//         </nav>
//       </div>
//     </>
//   );
// }


import { Link } from "react-router-dom";
import { NavLink } from "react-router-dom";
import { NavHashLink } from "react-router-hash-link";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();
  let userInfo="";
  let userId="";
  if(localStorage.getItem('userInfo'))
  {
    userInfo = JSON.parse(localStorage.getItem('userInfo'));
    if(userInfo)
      {  userId =userInfo._id;
      }

  }
  const logoutHandler = () => {
    localStorage.removeItem('userInfo');
    navigate('/UserLogin');
  };
  return (
    <>
      <div>
        <nav className="navbar navbar-expand-lg">
          <div className="container-fluid">
            <div
              className="collapse navbar-collapse justify-content-center"
              id="navbarSupportedContent"
            >
              <ul className="navbar-nav ">
                {/* 🔍 Search box */}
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
    
              {/* <Link to="/login
      ">
  <i className="bi bi-person-fill m-4 fs-4"></i>
</Link> */}


                

                {/* 🌐 Navigation Links */}
                <li className="nav-item">
                  <h5 className="px-4">
                    <NavLink
                      className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                      }
                      aria-current="page"
                      to="/"
                    >
                      HOME
                    </NavLink>
                  </h5>
                </li>
                <li className="nav-item">
                  <h5 className="px-4">
                    <NavLink
                      className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                      }
                      to="/about"
                    >
                      ABOUT
                    </NavLink>
                  </h5>
                </li>
                <li className="nav-item">
                  <h5 className="px-4">
                    <NavLink
                      className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                      }
                      to="/blog"
                    >
                      BLOG
                    </NavLink>
                  </h5>
                </li>
                <li className="nav-item">
                  <h5 className="px-4">
                    <NavHashLink
                      className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                      }
                      smooth
                      to="/#services"
                    >
                      SERVICES
                    </NavHashLink>
                  </h5>
                </li>
                <li className="nav-item">
                  <h5 className="px-4">
                    <NavLink
                      className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                      }
                      to="/contact"
                    >
                      CONTACT
                    </NavLink>
                  </h5>
                </li>

                {/* 👤 User Section */}
                {userInfo ? (
                  <>
                    <Link className="nav-link text-white" onClick={logoutHandler}>
                      Logout
                    </Link>
                    <Link
                      className="nav-link text-white"
                      to={`/MyOrders/${userId}`}
                    >
                      My Orders
                    </Link>
                    <Link
                      className="nav-link text-white"
                      to={`/CartPage/${userId}`}
                    >
                      <i className="fa fa-shopping-cart"></i>
                    </Link>
                  </>
                ) : (
                  <>
                    <Link className="nav-link" to="/signup" id="contact">
                      <i className="fa fa-user"></i>
                    </Link>
                  </>
                )}
              </ul>
            </div>
          </div>

          {/* 🟢 Logo */}
          <a className="navbar-brand text-center" href="#">
            <img
              src={require("../images/circlelogo.png")}
              width="35%"
              alt="logo"
            />
          </a>

          {/* 📱 Toggle button */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
        </nav>
      </div>

      {/* 📞 Call Now Section
      <div className="col-md-2">
        <span className="d-flex">
          <a className="text-dark py-2 pe-2 border-end border-white"></a>
          <i
            className="fa fa-2x fa-mobile-alt me-1 pe-0 px-3 py-3"
            id="hey"
          ></i>
          <h8 id="call" className="px-2 py-2">
            Call Now
            <br />
            <span id="now">+012 345 6793</span>
          </h8>
        </span>
      </div> */}
    </>
  );
}
