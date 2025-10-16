// import { useEffect } from "react";
// import { Link } from "react-router-dom";
// import { Outlet } from "react-router-dom";

// export default function AdminLayout() {
//     useEffect(() => {
//   const link = document.createElement('link');
//   link.rel = 'stylesheet';
//   link.href = '/admin.css'; // Ensure this is placed in the public folder or served path
//   document.head.appendChild(link);
//   return () => document.head.removeChild(link);
// }, []);
//      return(
//         <>
        
        
        
// <div class="d-flex flex-column flex-lg-row h-lg-full bg-surface-secondary">
//     {/* <!-- Vertical Navbar --> */}
//     <nav class="navbar show navbar-vertical h-lg-screen navbar-expand-lg px-0 py-3 navbar-light bg-white border-bottom border-bottom-lg-0 border-end-lg" id="navbarVertical">
//         <div class="container-fluid">
//             {/* <!-- Toggler --> */}
//             <button class="navbar-toggler ms-n2" type="button" data-bs-toggle="collapse" data-bs-target="#sidebarCollapse" aria-controls="sidebarCollapse" aria-expanded="false" aria-label="Toggle navigation">
//                 <span class="navbar-toggler-icon"></span>
//             </button>
//             {/* <!-- Brand --> */}
//             {/* <a class="navbar-brand py-lg-2 mb-lg-5 px-lg-6 me-0" href="#">
//                 <img src="https://preview.webpixels.io/web/img/logos/clever-primary.svg" alt="..."/>
//             </a> */}
//               <a class="navbar-brand py-lg-2 mb-lg-5 px-lg-6 me-0 text-center" href="#">
//                   {/* <img src={require('../images/circlelogo.png')}/> */}
//                   <h2>versecouture</h2>
//              </a>  
//               {/* <a className="navbar-brand d-flex align-items-center py-lg-2 mb-lg-5 px-lg-6 me-0" href="#">
//   <img
//     src={require('../images/circlelogo.png')}
//     alt="Logo"
//     width="60"
//     height="60"
//     className="me-2" // adds margin between image and text
//   />
//   <h2 className="mb-0 fs-4 fw-bold">versecouture</h2>
// </a> 
//  */}


//             {/* <!-- User menu (mobile) --> */}
//             <div class="navbar-user d-lg-none">
//                 {/* <!-- Dropdown --> */}
//                 <div class="dropdown">
//                     {/* <!-- Toggle --> */}
//                     <a href="#" id="sidebarAvatar" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
//                         <div class="avatar-parent-child">
//                             <img alt="Image Placeholder" src="https://images.unsplash.com/photo-1548142813-c348350df52b?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=3&w=256&h=256&q=80" class="avatar avatar- rounded-circle"/>
//                             <span class="avatar-child avatar-badge bg-success"></span>
//                         </div>
//                     </a>
//                     {/* <!-- Menu --> */}
//                     <div class="dropdown-menu dropdown-menu-end" aria-labelledby="sidebarAvatar">
//                         <a href="#" class="dropdown-item">Profile</a>
//                         <a href="#" class="dropdown-item">Settings</a>
//                         <a href="#" class="dropdown-item">Billing</a>
//                          {/* <hr class="dropdown-divider">  */}
//                          <hr className="dropdown-divider" />

//                         <a href="#" class="dropdown-item">Logout</a>
//                     </div>
//                 </div>
//             </div>
//             {/* <!-- Collapse --> */}
//             <div class="collapse navbar-collapse" id="sidebarCollapse">
//                 {/* <!-- Navigation --> */}
//                 <ul class="navbar-nav">
//                     <li class="nav-item">
//                         <a class="nav-link" href="#">
//                             <i class="bi bi-house"></i> Dashboard
//                         </a>
//                     </li>
//                     {/* <li class="nav-item">
//                         <a class="nav-link" href="#">
//                             <i class="bi bi-bar-chart"></i> Analitycs
//                         </a>
//                     </li>
//                     <li class="nav-item">
//                         <a class="nav-link" href="#">
//                             <i class="bi bi-chat"></i> Messages
//                             <span class="badge bg-soft-primary text-primary rounded-pill d-inline-flex align-items-center ms-auto">6</span>
//                         </a>
//                     </li>
//                     <li class="nav-item">
//                         <a class="nav-link" href="#">
//                             <i class="bi bi-bookmarks"></i> Collections
//                         </a>
//                     </li> */}
//                     <li class="nav-item">
//                         <Link class="nav-link" to="/dashboard/enquiries">
//                             <i class="bi bi-people"></i> Enquiries
//                         </Link>
//                     </li>
//                     <li class="nav-item">
//                         <Link class="nav-link" to="/dashboard/subscription">
//                             <i class="bi bi-people"></i> subscription
//                         </Link>
//                     </li>
//                      <li class="nav-item">
//                         <Link class="nav-link" to="/dashboard/category">
//                             <i class="bi bi-people"></i> categoryes
//                         </Link>
//                     </li>
                    
//                      <li class="nav-item">
//                         <Link class="nav-link" to="/dashboard/product">
//                             <i class="bi bi-people"></i> product
//                         </Link>
//                     </li>

//   <li class="nav-item">
//                         <Link class="nav-link" to="/dashboard/blog">
//                             <i class="bi bi-people"></i> Blogs
//                         </Link>
//                     </li>
// <li class="nav-item">
//                         <Link class="nav-link" to="/dashboard/AdminOrders">
//                             <i class="bi bi-people"></i> Orders
//                         </Link>
//                     </li>

//                 </ul>




//                 {/* <!-- Divider --> */}
//                 {/* <hr class="navbar-divider my-5 opacity-20"> */}
//                 {/* <hr class="navbar-divider my-5 opacity-20"> */}
// <hr className="navbar-divider my-5 opacity-20" />

                
//                 {/* <!-- Push content down --> */}
//                 <div class="mt-auto"></div>
//                 {/* <!-- User (md) --> */}
//                 <ul class="navbar-nav">
//                     <li class="nav-item">
//                         <a class="nav-link" href="#">
//                             <i class="bi bi-person-square"></i> Account
//                         </a>
//                     </li>
//                     <li class="nav-item">
//                         <a class="nav-link" href="#">
//                             <i class="bi bi-box-arrow-left"></i> Logout
//                         </a>
//                     </li>
  
                    
//                 </ul>
//             </div>
//         </div>
//     </nav>
//     {/* <!-- Main content --> */}
//     <div class="h-screen flex-grow-1 overflow-y-lg-auto">
//         {/* <!-- Header --> */}
//         <header class="bg-surface-primary border-bottom pt-6">
//             <div class="container-fluid">
//                 <div class="mb-npx">
//                     <div class="row align-items-center">
//                         <div class="col-sm-6 col-12 mb-4 mb-sm-0">
//                             {/* <!-- Title --> */}
//                             <h1 class="h2 mb-0 ls-tight">Application</h1>
//                         </div>
//                         {/* <!-- Actions --> */}
//                         <div class="col-sm-6 col-12 text-sm-end">
//                             <div class="mx-n1">
                                
//                                 <a href="#" class="btn d-inline-flex btn-sm btn-primary mx-1">
//                                     <span class=" pe-2">
//                                         <i class="bi bi-plus"></i>
//                                     </span>
//                                     <span>Create</span>
//                                 </a>
//                             </div>
//                         </div>
//                     </div>
//                     {/* <!-- Nav --> */}
                    
//                 </div>
//             </div>
//         </header>




//         <Outlet/>

//         </div>
// </div>

// </>
//      )}

 import { useEffect } from "react";
import { Link, useNavigate, Outlet } from "react-router-dom";


export default function AdminLayout() {
  const navigate = useNavigate();

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "/admin.css"; // Ensure this is placed in the public folder or served path
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);

  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (confirmLogout) {
      localStorage.removeItem("token"); // अगर token इस्तेमाल कर रहे हो
      navigate("/"); // redirect to home
    }
  };

  return (
    <>
      <div className="d-flex flex-column flex-lg-row h-lg-full bg-surface-secondary">
        {/* <!-- Vertical Navbar --> */}
        <nav
          className="navbar show navbar-vertical h-lg-screen navbar-expand-lg px-0 py-3 navbar-light bg-white border-bottom border-bottom-lg-0 border-end-lg"
          id="navbarVertical"
        >
          <div className="container-fluid">
            {/* <!-- Toggler --> */}
            <button
              className="navbar-toggler ms-n2"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#sidebarCollapse"
              aria-controls="sidebarCollapse"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            {/* <!-- Brand --> */}
            <a className="navbar-brand py-lg-2 mb-lg-5 px-lg-6 me-0 text-center" href="#">
              <h2>versecouture</h2>
            </a>

            {/* <!-- Collapse --> */}
            <div className="collapse navbar-collapse" id="sidebarCollapse">
              {/* <!-- Navigation --> */}
              <ul className="navbar-nav">
                <li className="nav-item">
                  <a className="nav-link" href="#">
                    <i className="bi bi-house"></i> Dashboard
                  </a>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/dashboard/enquiries">
                    <i className="bi bi-people"></i> Enquiries
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/dashboard/subscription">
                    <i className="bi bi-people"></i> Subscription
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/dashboard/category">
                    <i className="bi bi-people"></i> Categories
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/dashboard/product">
                    <i className="bi bi-people"></i> Products
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/dashboard/blog">
                    <i className="bi bi-people"></i> Blogs
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/dashboard/AdminOrders">
                    <i className="bi bi-people"></i> Orders
                  </Link>
                </li>
              </ul>

              <hr className="navbar-divider my-5 opacity-20" />

              {/* <!-- User --> */}
              <ul className="navbar-nav">
                {/* <li className="nav-item">
                  <a className="nav-link" href="#">
                    <i className="bi bi-person-square"></i> change password
                  </a>
                </li> */}
              <ul className="navbar-nav">
  <li className="nav-item">
    <Link className="nav-link" to="change-password">
      <i className="bi bi-person-square"></i> Change Password
    </Link>
  </li>
</ul>


                
                <li className="nav-item">
                  <button
                    className="nav-link bg-transparent border-0 text-start w-100"
                    onClick={handleLogout}
                  >
                    <i className="bi bi-box-arrow-left"></i> Logout
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        {/* <!-- Main content --> */}
        <div className="h-screen flex-grow-1 overflow-y-lg-auto">
          {/* <!-- Header --> */}
          <header className="bg-surface-primary border-bottom pt-6">
            <div className="container-fluid">
              <div className="mb-npx">
                <div className="row align-items-center">
                  <div className="col-sm-6 col-12 mb-4 mb-sm-0">
                    <h1 className="h2 mb-0 ls-tight">Application</h1>
                  </div>
                  <div className="col-sm-6 col-12 text-sm-end">
                    <div className="mx-n1">
                      <a href="#" className="btn d-inline-flex btn-sm btn-primary mx-1">
                        <span className="pe-2">
                          <i className="bi bi-plus"></i>
                        </span>
                        <span>Create</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </header>

          <Outlet />
        </div>
      </div>
    </>
  );
}
