import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import { Autoplay, Navigation, Pagination, Scrollbar } from "swiper/modules";

import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import { Link } from "react-router-dom";
import Header from "./Header";

import { useEffect, useState } from "react"







function Download_card(props) {


  return (
    <div class="col-lg-3">
      <div className="zoomimg">
      <img src={props.images} height="370px" width="100%" />
      </div>
      <h5 class="p-1 ">{props.para}</h5>
      <h6 class="p-0.2 m-1 px-5 mx-4"><span className=" text-danger text-decoration-line-through">&#8377; {props.mrp}</span>
      <span className="ms-3">   &#8377; {props.price}</span></h6>
      <div class="mx-5 p-4">
        <button type="button" class="btn  fw-bold  btncart">
          Add to cart
        </button>

         

      </div>
    </div>
  );
}

export default function Home() {
      const [items, setitems]=useState([]);
 useEffect(()=>{
           fetch(`${process.env.REACT_APP_API_URL}/api/categories`)
           .then(response=>response.json())
           .then(data=>setitems(data))
           .catch(error=>console.log(error))
       },[]);

  return (
    <>
      {/* <div class="row m-5">
        <div class="col ">
          <div
            class="group"
            data-aos="fade-right"
            data-aos-offset="300"
            data-aos-easing="ease-in-sine"
          >
            <div class="main" data-aos="fade-left">
              <h3 class="display-5 text-center fw-bold ">
                cloths for your <br />
                best moment
              </h3>
              <button type="button" class="btn btn-outline-dark fw-bold">
                START SHOPPING
              </button>
            </div>
          </div>
        </div>
      </div> */}
     <div className="row  bg-dark text-white py-3">
      <div className="col-lg-9">
        <h4 className="m-2 text-light">free shipping worldwide </h4>
        
      </div> 
      <div class="col-lg-3">
        <a href="https://www.facebook.com" target="_blank" class="text-white me-3">
        <i class="bi bi-facebook fs-3 " ></i>
        </a>
        <a href="https://www.instagram.com/versecouture10/?hl=en" target="_blank" class="text-white me-3">
      <i class="bi bi-instagram m-3 fs-3" ></i>
      </a>
       <a href="https://www.google.com" target="_blank" class="text-white">
      <i class="bi bi-google fs-3"></i>
      </a>
      <Link to="/Signup
      ">
  <i className="bi bi-person-fill m-4 fs-4"></i>
</Link>

      </div>
     </div>
    
     <section class="backimages">
      <Header/>
      <div className="row p-5 m-2">
      
<div className="col-lg-3 ">
   <img src=" https://docket.kartmax.in/sites/9s145MyZrWdIAwpU0JYS/product-images/lilac_purple_floor_length_style_anarkali_suit_1694080761as2779950_1.jpg "
   width="100%"
     hight="1000px"
   
   />
</div>

<div className="col-lg-3  mt-5">
   <img src="https://pictures.kartmax.in/cover/live/600x800/quality=6/sites/9s145MyZrWdIAwpU0JYS/product-images/lilac_purple_floor_length_style_anarkali_suit_1694080761as2779950_2.jpg"
   
   width="100%"
     hight="1000px"
   />
    
</div>

<div className="col-lg-6 mt-5 pt-5 text-center">
  
  <h3 class="display-1 fw-bold">Verse couture</h3>
  <h2>Unique fashion for women</h2>
  <p>Feel-good shopping. Find it, love it, buy it. Find yourself. Get better looking.<br/> Great stores. Great choices.
     Here to make your life easier. Impossible is nothing.<br/> In-line with online retail. Inspiring store to buy more.
   </p>
  <button type="button" class="btn btn-outline-dark fw-bold">
                START SHOPPING
              </button>

</div>
      </div>
     </section>

      {/* <div class="row mt-5 pt-5">
        <div class="col-lg-7 m-5 p-5" data-aos="fade-down">
          <img
            src="https://images.pexels.com/photos/1462637/pexels-photo-1462637.jpeg?cs=srgb&dl=pexels-anastasiya-gepp-654466-1462637.jpg&fm=jpg"
            width="100%"
            height="700px"
          />
        </div>

        <div class="col-lg-4 pt-5 py-5" data-aos="fade-down">
          <div class="position-relative">
            <img
              src="https://www.thefashionstation.in/wp-content/uploads/2025/01/3_215e3f99-5f15-4f17-b4db-e20d800930d8.jpg"
              height="600px"
              width="80%"
              class="mtimg"
            />
            <div class="overlaytext" data-aos="flip-left">
              <h1 class="lll">curated to your style</h1>
            </div>
          </div>
        </div>
      </div> */}
      {/*  */}
      {/* <div class="row" id="mid">
        <div class="col-lg-12">
          <img src="https://img.freepik.com/free-photo/beautiful-black-woman-with-afro-curls-hairstyle-smiling-model-dressed-summer-hipster-clothes-sexy-carefree-female-posing-near-blue-wall-studio-tanned-cheerful-sunglasses_158538-24783.jpg?semt=ais_hybrid&w=740"
           height="500px"
           width="90%"
          />
          </div>
        
        <div class="up">
          <h3>Hot trends<br/>
for her
</h3>



        </div>
      </div> */}

  {/*  */}

     <div className="row" data-aos="zoom-in">
      <div className="col-12 mt-3 text-center ">
        <h1 class=" pick display-1 fw-bold">Our Services</h1>
        <h4>Get your favorite outfits delivered anywhere in the world.</h4>
      </div>
     </div>
  

      <section id="services">
        <div className="row mt-3 px-1 py-1">
{items.length > 0 ? (
  items.map((item, index) => (
    <div className="col-lg-4 p-0" key={item._id || index}>
      <div className="parts">
        <img
          src={item.photo.trim()}
          height="700px"
          width="100%"
          alt={item.title}
          
        />
        <div className="mainparts">
          <h2 className="display-1 fw-bold">{item.title}</h2>
          <Link to={`/servicedetails/${item._id}`}>
            <button type="button" className="btn btn-outline-light fw-bold">
              START SHOPPING
            </button>
          </Link>
        </div>
      </div>
    </div>
  ))
) : (
  <p className="text-center">Loading categories...</p>
)}          
          {/* <div class="col-lg-4 p-0">
            <div class="parts">
              <img
                src="https://www.admyrin.com/cdn/shop/products/RT-SK-KHB-167685_800x1040.jpg?v=1681298487"
                height="700px"
                width="100%"
                data-aos="flip-left"
              />
              <div class="mainparts">
                <h2 class="display-1 fw-bold">party wear suits</h2>
               <Link to="/servicedetails"> <button type="button" class="btn btn-outline-light fw-bold">
                  START SHOPPING
                </button>
                </Link>
              </div>
            </div>
          </div>
          <div class="col-lg-4 p-0">
            <div class="parts">
              <img
                src={
                  "https://www.pluchdesigns.com/cdn/shop/files/5E148879-E6A3-412C-9A20-EE085BA340A2.jpg?v=1725775967"
                }
                height="700px"
                width="100% "
                data-aos="flip-left"
              />
              <div class="mainparts">
                <h2 class="display-1 fw-bold">
                  coat's <br />
                  sats
                </h2>
                <button type="button" class="btn btn-outline-light fw-bold">
                  START SHOPPING
                </button>
              </div>
            </div>
          </div>
          <div class="col-lg-4 p-0">
            <div class="parts">
              <img
                src="https://images.pexels.com/photos/15008279/pexels-photo-15008279.jpeg"
                height="700px"
                width="100%"
                data-aos="flip-left"
              />
              <div class="mainparts">
                <h2 class="display-1 fw-bold">western dress</h2>
                <button type="button" class="btn btn-outline-light fw-bold">
                  START SHOPPING
                </button>
              </div>
            </div>
          </div>  */}
        </div>
      </section>

      {/*  */}
      <div class="row mt-5 ">
        <div class="col " id="head">
          <marquee direction="left">
            <h1> UNIQUE FASHION FOR WOMEN </h1>
          </marquee>
        </div>
      </div>
      <div class="row text-center" data-aos="zoom-in">
        <div class="col p-3 mt-4">
          <h1 class=" pick display-1 fw-bold">Indian arrivals</h1>
          <p>
            For arrivals in India, comfortable and modest clothing is generally
            recommended. <br />
            Options like salwar kameez, kurtas, and sarees are popular choices.{" "}
            <br />
            Lightweight and breathable fabrics like cotton are suitable for the
            climate, and <br />
            it's also wise to pack a scarf or shawl for covering shoulders and
            knees when visiting religious sites.
          </p>
        </div>
      </div>
      {/* <!--row end--> */}
      {/* <div class="row m-4 p-4" id="cards">
        <div class="col-lg-3">
          <img src={require("../images/t1.jpg")} height="370px" width="100%" />
          <h3 class="p-3 px-5">indowestern suits</h3>
          <h3 class="p-0.2 m-1 px-5 mx-4">$30</h3>
          <div class="mx-5 p-2">
            <button type="button" class="btn btn-outline-dark fw-bold">
              add to card
            </button>
          </div>
        </div>

        <div class="col-lg-3">
          <img src={require("../images/t2.jpg")} height="370px" width="100%" />
          <h3 class="p-3 px-5">western suits</h3>
          <h3 class="p-0.2 m-1 px-5 mx-4">$30</h3>
          <div class="mx-5 p-2">
            <button type="button" class="btn btn-outline-dark fw-bold">
              add to card
            </button>
          </div>
        </div>

        <div class="col-lg-3">
          <img src={require("../images/t3.jpg")} height="370px" width="100%" />
          <h3 class="p-3 px-5">ethenic wears</h3>
          <h3 class="p-0.2 m-1 px-5 mx-4">$30</h3>
          <div class="mx-5 p-2">
            <button type="button" class="btn btn-outline-dark fw-bold">
              add to card
            </button>
          </div>
        </div>

        <div class="col-lg-3">
          <img src={require("../images/t4.webp")} height="370px" width="100%" />
          <h3 class="p-3 px-5">lawn suits</h3>
          <h3 class="p-0.2 m-1 px-5 mx-4">$30</h3>
          <div class="mx-5 p-2">
            <button type="button" class="btn btn-outline-dark fw-bold">
              add to card
            </button>
          </div>
        </div>
        <div class="row m-4 p-4" id="cards">
          <div class="col-lg-3">
            <img
              src={require("../images/t8.jpg")}
              height="370px"
              width="100%"
            />
            <h3 class="p-3 px-5">co-ords sat</h3>
            <h3 class="p-0.2 m-1 px-5 mx-4">$30</h3>
            <div class="mx-5 p-2">
              <button type="button" class="btn btn-outline-dark fw-bold">
                add to card
              </button>
            </div>
          </div>

          <div class="col-lg-3">
            <img
              src={require("../images/c1.jpg")}
              height="370px"
              width="100%"
            />
            <h3 class="p-3 px-5">Accessories</h3>
            <h3 class="p-0.2 m-1 px-5 mx-4">$30</h3>
            <div class="mx-5 p-2">
              <button type="button" class="btn btn-outline-dark fw-bold">
                add to card
              </button>
            </div>
          </div>

          <div class="col-lg-3">
            <img
              src={require("../images/c2.webp")}
              height="370px"
              width="100%"
            />
            <h3 class="p-3 px-5">casual dress</h3>
            <h3 class="p-0.2 m-1 px-5 mx-4">$30</h3>
            <div class="mx-5 p-2">
              <button type="button" class="btn btn-outline-dark fw-bold">
                add to card
              </button>
            </div>
          </div>

          <div class="col-lg-3">
            <img
              src={require("../images/c3.jpg")}
              height="370px"
              width="100%"
            />
            <h3 class="p-3 px-5">jaipure suits</h3>
            <h3 class="p-0.2 m-1 px-5 mx-4">$30</h3>
            <div class="mx-5 p-2">
              <button type="button" class="btn btn-outline-dark fw-bold">
                add to card
              </button>
            </div>
          </div>
        </div> */}

      <div className="container-fluid  p-4 text-center">
        <div className="row cards" data-aos="zoom-in" text-center id="cards">
          <Download_card
            images="https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcT8fB9f94D8LH5KHL7vYSYCVCIrjy2yg34Btk4K-_VlpVSeQ5UUQCiP12-oykF-4WQOzZAissjoA3Y9fdoCwX1qTl6f7DBLsL5Douup2do"
            para="indowestern suits" mrp="3000"
            price="2500"
          />
          <Download_card
            images={"https://img.faballey.com/images/Product/XKS04397Z/d3.jpg"}
            para="western suits" mrp="2500"
            price="1500"
          />

          <Download_card
            images={
              "https://www.oneweindia.com/cdn/shop/products/588A56EA-B96C-4F7D-9DA0-0349BDCB32D1_1_105_c.jpg?v=1650025841&width=600"
            }
            para="jaipure suits" mrp="2800"
            price="1900"
          />
          <Download_card
            images={
              "https://i.pinimg.com/736x/68/6a/72/686a72eaa0711352f557c5e5b49857fd.jpg"
            }
            para="lawn suits"  mrp="2900"
            price="1800"
          />
          <Download_card
            images={
              "https://www.aachho.com/cdn/shop/files/3_62da7f8e-d52d-4205-9f82-6ab7aaf08910_1000x.jpg?v=1725540569"
            }
            para="casual suits"  mrp="3000"
            price="2000"
          />
          <Download_card
            images={
              "https://libaskurti.com/cdn/shop/files/WhatsAppImage2024-07-24at7.18.42PM_ef63034b-6604-4df6-9f9a-16b79ba9714c.jpg?v=1749492841&width=990"
            }
            para="co-ords sat" mrp="2500"
            price="1500"
          />
          <Download_card
            images="https://www.moomaya.com/cdn/shop/files/MMY-MCS429-PCS2_1_NW_AMZ.jpg?v=1726219202"
            para="Accessories"  mrp="2800"
            price="1800"
          />
          <Download_card
            images="https://assets.ajio.com/medias/sys_master/root/20240722/DGiK/669e61766f60443f31988816/-473Wx593H-700217348-green-MODEL.jpg"
            para="dresses"  mrp="2000"
            price="1300"  
          />
        </div>

        <div class="row pt-5">
          <div class="col" id="head">
            <marquee direction="left">
              <h1>A style for every story </h1>
            </marquee>
          </div>
        </div>
        {/* <div class="row">
         <div class="col-lg-4">
         <div class="card"  >
  {/* <img src="..." class="card-img-top" alt="..."/> */}
        {/* <div class="card-body">
    <h5 class="card-title">Card title</h5>
    <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
    <a href="#" class="btn btn-primary">Go somewhere</a>
  </div>
</div>
        </div>
        </div> */}

        <div class="row mt-5 mb-5  " id="backimage">
          <div class="col text-white text-center">
            <h3 class=" display-1 fw-bold center"> CLOTHING EMBASSDOR</h3>
            <p class="mx-5">
              {" "}
              A brand ambassador is a person who represents and promotes a
              company,<br/>its products, or services to the public.
              <br />
              They act as a public face for the brand, often engaging with
              customers and building brand <br/>awareness through various channels,
              including social media, events, and personal interactions. <br />
              {" "}
            </p>
          </div>
        </div>

         <div class="row">
          <Swiper
            // install Swiper modules
            modules={[Navigation, Pagination, Scrollbar, Autoplay]}
            spaceBetween={50}
            slidesPerView={6}
            navigation
            autoplay
            pagination={{ clickable: true }}
            // scrollbar={{ draggable: true }}
            onSwiper={(swiper) => console.log(swiper)}
            onSlideChange={() => console.log("slide change")}
          >
            <SwiperSlide><img  className="round-img" src={require('../images/c1.png')} hight="500px" width="100%"/>Girls collection</SwiperSlide>
            <SwiperSlide><img  className="round-img" src="https://150698241.v2.pressablecdn.com/women-fashion/wp-content/uploads/sites/187/2021/06/cat1.png" hight="700px" width="100%" />New product </SwiperSlide>
            <SwiperSlide><img  className="round-img"src="https://150698241.v2.pressablecdn.com/women-fashion/wp-content/uploads/sites/187/2021/06/cat3.png" hight="700px" width="100%"/>Accessories</SwiperSlide>
            <SwiperSlide><img  className="round-img"src="https://150698241.v2.pressablecdn.com/women-fashion/wp-content/uploads/sites/187/2021/06/cat2.png" hight="700px" width="100%"/>sunglasses</SwiperSlide>
            <SwiperSlide><img  className="round-img"src="https://150698241.v2.pressablecdn.com/women-fashion/wp-content/uploads/sites/187/2021/06/cat8.png" hight="700px" width="100%"/>makeups</SwiperSlide>
            <SwiperSlide><img  className="round-img"src="https://150698241.v2.pressablecdn.com/women-fashion/wp-content/uploads/sites/187/2021/06/cat6.png" hight="700px" width="100%"/>clothing</SwiperSlide>
            <SwiperSlide><img  className="round-img"src="https://150698241.v2.pressablecdn.com/women-fashion/wp-content/uploads/sites/187/2021/06/cat5.png" hight="700px" width="100%"/>Best deals</SwiperSlide>
            <SwiperSlide><img  className="round-img"src="https://150698241.v2.pressablecdn.com/women-fashion/wp-content/uploads/sites/187/2021/06/cat4.png" hight="700px" width="100%"/>On sales </SwiperSlide>
            rgb(33, 184, 176) ...
          </Swiper>
        </div> 

        {/* <div class="row">
          <div class="col-lg-6">
            <img src={require("../images/t2.jpg")} height="500px" wigth="60%" />
          </div>
        </div>

        <div class="col-lg-6">
          <h1>story about beauty</h1>
          <p>bgeuyfc jkchskdh hcAJD hcsgh xncg cjhmdgmcbhca</p>
        </div> */}
        <div class="row  mt-5  pt-5" data-aos="zoom-in-up">
          <div class="col-lg-6 text-white " id="solo">
            <h1 class=" display-1 pt-4 fw-bold  text-center py-4 ">
              EASY
              <br /> SHOPPING
            </h1>
            <p class="px-5 text-center">
              {/* Easy Shopping, Happy You.

“Seamless Style, Simple Shopping” */}

Shop Smart. Shop Easy.
<br/>
Seamless Style, Simple Shopping.

            </p>

            <h2 class="fw-bold text-center pt-5">
              <i class="bi bi-cart"></i>Free shipping.
            </h2>
            <p class="px-5 text-center pt-2">
              Fast, free & reliable delivery
            </p>

            <h2 class="fw-bold text-center pt-4">
              <i class="bi bi-arrow-clockwise"></i>Free return.
            </h2>
            <p class="px-5 text-center pt-2">
              Easy exchanges, zero extra cost.”
            </p>

            <h2 class="fw-bold text-center pt-4">
              <i class="bi bi-geo-alt"></i>Free pickups.
            </h2>
            <p class="px-5 text-center pt-2">
              Returns made effortless with free pickup service.
            </p>
          </div>
          <div class="col-lg-6  p-0">
            {/* <img src={require('https://images.unsplash.com/photo-1441986300917-64674bd600d8?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y2xvdGhpbmclMjBzdG9yZXxlbnwwfHwwfHx8MA%3D%3D')} */}
            {/* height="800px" width="100%"/ */}
            <img
              src={
                "//www.weddingsutra.com/images/wedding-images/blog-images/pernia/pernia-03.jpg"
              }
              height="800px"
              width="100%"
            />
          </div>
        </div>
      </div>
      {/* <Swiper
            // install Swiper modules
            modules={[Navigation, Pagination, Scrollbar, Autoplay]}
            spaceBetween={70}
            slidesPerView={3}
            navigation
            autoplay
            pagination={{ clickable: true }}
            scrollbar={{ draggable: true }}
            onSwiper={(swiper) => console.log(swiper)}
            onSlideChange={() => console.log("slide change")}
          >
            <SwiperSlide><img   src={require('../images/c1.png')} hight="500px" width="70%"/>Girls collection</SwiperSlide>
            <SwiperSlide><img   src="https://150698241.v2.pressablecdn.com/women-fashion/wp-content/uploads/sites/187/2021/06/cat1.png" hight="500px" width="70%" /> </SwiperSlide>
            <SwiperSlide><img  src="https://150698241.v2.pressablecdn.com/women-fashion/wp-content/uploads/sites/187/2021/06/cat3.png" hight="500px" width="70%"/></SwiperSlide>
            <SwiperSlide><img  src="https://150698241.v2.pressablecdn.com/women-fashion/wp-content/uploads/sites/187/2021/06/cat2.png" hight="500px" width="70%"/></SwiperSlide>
            <SwiperSlide><img  src="https://150698241.v2.pressablecdn.com/women-fashion/wp-content/uploads/sites/187/2021/06/cat8.png" hight="500px" width="70%"/></SwiperSlide>
            <SwiperSlide><img  src="https://150698241.v2.pressablecdn.com/women-fashion/wp-content/uploads/sites/187/2021/06/cat6.png" hight="500px" width="70%"/></SwiperSlide>
            <SwiperSlide><img  src="https://150698241.v2.pressablecdn.com/women-fashion/wp-content/uploads/sites/187/2021/06/cat5.png" hight="500px" width="70%"/></SwiperSlide>
            <SwiperSlide><img  src="https://150698241.v2.pressablecdn.com/women-fashion/wp-content/uploads/sites/187/2021/06/cat4.png" hight="500px" width="70%"/> </SwiperSlide>
        
          </Swiper> */}
        
      {/*  */}
      <div class="row mt-5 mb-5" id="color">
        <div class="col p-5 m-5 text-white ">
          <h1 class="display-1 fw-bold text-center py-3">
            65% off on all items.
          </h1>
          <h3 class="fw-bold pt-2 text-center">Limited time offer.</h3>

          <p class="pt-4 text-center " font-size="large">
            
           Our Promise: Quality fabrics, perfect fits, and trendsetting designs.
         <br/>
         Our Mission: To bring international fashion sensibilities with a local touch to Bathinda.
          </p>

          <div class="text-center text-white p-3">
            <button
              type="button"
              class="btn btn-outline-dark text-white fw-bold"
            >
              Start Shopping
            </button>
          </div>
        </div>
      </div>
      {/*  */}
      <div class="row m-5 text-center p-4 my-2 mx-5 px-5 mb-5 mt-4" id="KIDS">
        <div class="col col-lg-3">
          <i class="icon bi bi-box-arrow-in-down"></i>

          <h6 class="p-3  my-2  "> Ready-made</h6>
          <h3 class="p-1  fw-bold ">Short sleeve</h3>
        </div>

        <div class="col col-lg-3 ">
          <i class="icon bi bi-window-dock"></i>

          <h6 class="p-3  my-2">Fast Shipping</h6>
          <h3 class="p-1  fw-bold">Round Neck</h3>
        </div>
        <div class="col col-lg-3">
          <i class="icon bi bi-geo-alt"></i>

          <h6 class="p-3  my-2"> Locators</h6>
          <h3 class="p-1 fw-bold">Cotton 100%</h3>
        </div>
        <div class="col col-lg-3">
          <i class="icon bi bi-lightning-charge"></i>

          <h6 class="p-3 "> Fast Services</h6>
          <h3 class="p-1  fw-bold ">Yes</h3>
        </div>
      </div>
      {/*  */}
      <div class="row mb-5" id="heading" height="700px">
        <div class="col ">
          <h1 class="display-1 text-center fw-bold">
            Got questions or <br /> suggestions?
          </h1>
          <p class="text-center">
           Your feedback makes us better.
           <br/>
           
          Connecting style with conversations.
          </p> 
          <div class="non">
            <Link to="/contact"><button type="button" class="btn btn-outline-light fw-bold ">
              CONTACT HERE
            </button>
            </Link>
          </div>
        </div>
      </div>
      {/*  */}
    </>
  );
}
