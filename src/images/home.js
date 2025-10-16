export default function Home() {
  return (
    <div class="container-fluid">
      <div class="row">
        <div class="col">
          <h1 class="display-4 text-center">VERSE COUTURE</h1>
        </div>
      </div>
      <nav class="navbar navbar-expand-lg bg-body-tertiary">
        <div class="container-fluid">
          <div
            class="collapse navbar-collapse justify-content-center"
            id="navbarSupportedContent"
          >
            <ul class="navbar-nav ">
              <li class="nav-item">
                <a class="nav-link active " aria-current="page" href="#">
                  HOME
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link active" aria-current="page" href="#">
                  BLOGS
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link " href="#">
                  SHOP
                </a>
              </li>
              <li class="nav-item dropdown">
                <a
                  class="nav-link dropdown-toggle "
                  href="#"
                  role="button"
                  data-bs-toggle="CATEGROIUS"
                  aria-expanded="false"
                >
                  CATEGROIUS
                </a>
                <ul class="dropdown-menu">
                  <li>
                    <a class="dropdown-item" href="#">
                      Action
                    </a>
                  </li>
                  <li>
                    <a class="dropdown-item" href="#">
                      Another action
                    </a>
                  </li>
                  <li>
                    <hr class="dropdown-divider" />
                  </li>
                  <li>
                    <a class="dropdown-item" href="#">
                      Something else here
                    </a>
                  </li>
                </ul>
              </li>
              <li class="nav-item">
                <a class="nav-link disabled" aria-disabled="true">
                  PRODUCTS
                </a>
              </li>
            </ul>
            <form class="d-flex" role="search">
              <input
                class="form-control me-2"
                type="search"
                placeholder="Search"
                aria-label="Search"
              />
              {/* <!-- <button class="btn btn-outline-success" type="submit"></button> --> */}
            </form>
          </div>
        </div>
      </nav>
      <div class="row m-5">
        <div class="col ">
          <div class="group">
            <div class="main">
              <h3 class="display-5 text-center fw-bold px-5 mt-5">
                Unique Fashion <br />
                for women
              </h3>
              <button type="button" class="btn btn-outline-dark fw-bold">
                START SHOPPING
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="row">
        <div class="col-lg-7 m-5 p-5">
          <img
            src="https://i.pinimg.com/736x/a2/bf/7e/a2bf7e7396d314e7cac69d4d9dd59d84--womens-casual-dresses-fashion-dresses.jpg"
            width="100%"
            height="700px"
          />
        </div>

        <div class="col-lg-4 pt-5 py-5 ">
          <div class="position-relative">
            <img
              src="https://i.pinimg.com/originals/01/1e/0c/011e0ca5d0cb1e53a51ac331681163e4.png"
              height="500px"
              width="100%"
              class="mtimg"
            />
            <div class="overlaytext">
              <h1>A Style for every story</h1>
            </div>
          </div>
        </div>
      </div>
      <div class="row">
        <div class="col" id="head">
          <marquee direction="left">
            <h1>now first order then off 50% now first order then off 50% </h1>
          </marquee>
        </div>
      </div>
      <div class="row text-center">
        <div class="col p-5 m-4">
          <h1 class="display-1 fw-bold">New arrivals</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Dignissimos, aliquam expedita?
            <br /> Commodi unde placeat sint quisquam repellendus in. Deleniti
            illum eius nihil cumque, at adipisci minima suscipit earum odit
            nulla?
          </p>
        </div>
      </div>
      {/* <!--row end--> */}
      <div class="row m-4 p-4" id="cards">
        <div class="col-lg-3">
          <img src={require('../images/t1.jpg')} height="370px" width="100%" />
          <h3 class="p-3 px-5">dress</h3>
          <h3 class="p-0.2 m-1 px-5 mx-4">$30</h3>
          <div class="mx-5 p-2">
            <button type="button" class="btn btn-outline-dark fw-bold">
              add to card
            </button>
          </div>
        </div>

        <div class="col-lg-3">
          <img src={require('../images/t2.jpg')} height="370px" width="100%" />
          <h3 class="p-3 px-5">dress</h3>
          <h3 class="p-0.2 m-1 px-5 mx-4">$30</h3>
          <div class="mx-5 p-2">
            <button type="button" class="btn btn-outline-dark fw-bold">
              add to card
            </button>
          </div>
        </div>

        <div class="col-lg-3">
          <img src={require('../images/t3.jpg')} height="370px" width="100%" />
          <h3 class="p-3 px-5">dress</h3>
          <h3 class="p-0.2 m-1 px-5 mx-4">$30</h3>
          <div class="mx-5 p-2">
            <button type="button" class="btn btn-outline-dark fw-bold">
              add to card
            </button>
          </div>
        </div>

        <div class="col-lg-3">
          <img src={require('../images/t4.webp')} height="370px" width="100%" />
          <h3 class="p-3 px-5">dress</h3>
          <h3 class="p-0.2 m-1 px-5 mx-4">$30</h3>
          <div class="mx-5 p-2">
            <button type="button" class="btn btn-outline-dark fw-bold">
              add to card
            </button>
          </div>
        </div>
        <div class="row m-4 p-4" id="cards">
          <div class="col-lg-3">
            <img src={require('../images/t8.jpg')} height="370px" width="100%" />
            <h3 class="p-3 px-5">dress</h3>
            <h3 class="p-0.2 m-1 px-5 mx-4">$30</h3>
            <div class="mx-5 p-2">
              <button type="button" class="btn btn-outline-dark fw-bold">
                add to card
              </button>
            </div>
          </div>

          <div class="col-lg-3">
            <img src={require('../images/c1.jpg')} height="370px" width="100%" />
            <h3 class="p-3 px-5">dress</h3>
            <h3 class="p-0.2 m-1 px-5 mx-4">$30</h3>
            <div class="mx-5 p-2">
              <button type="button" class="btn btn-outline-dark fw-bold">
                add to card
              </button>
            </div>
          </div>

          <div class="col-lg-3">
            <img src={require('../images/c2.webp')} height="370px" width="100%" />
            <h3 class="p-3 px-5">dress</h3>
            <h3 class="p-0.2 m-1 px-5 mx-4">$30</h3>
            <div class="mx-5 p-2">
              <button type="button" class="btn btn-outline-dark fw-bold">
                add to card
              </button>
            </div>
          </div>

          <div class="col-lg-3">
            <img src={require('../images/c3.jpg')} height="370px" width="100%" />
            <h3 class="p-3 px-5">dress</h3>
            <h3 class="p-0.2 m-1 px-5 mx-4">$30</h3>
            <div class="mx-5 p-2">
              <button type="button" class="btn btn-outline-dark fw-bold">
                add to card
              </button>
            </div>
          </div>

        </div>
        <div class="row">
          <div class="col" id="head">
            <marquee direction="left">
              <h1>
                now first order then off 50% now first order then off 50%{" "}
              </h1>
            </marquee>
          </div>
         </div>
         <div class="row">
         <div class="col-lg-4">
         <div class="card"  >
  {/* <img src="..." class="card-img-top" alt="..."/> */}
  <div class="card-body">
    <h5 class="card-title">Card title</h5>
    <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
    <a href="#" class="btn btn-primary">Go somewhere</a>
  </div>
</div>
        </div>
        </div>
        
      </div>
    
    </div>
    
  )
}
