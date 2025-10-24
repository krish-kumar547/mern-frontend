// import { useState, useEffect } from "react";
// import { useParams } from "react-router-dom";
// import ImageGallery from "react-image-gallery";
// // import stylesheet if you're not already using CSS @import
// import "react-image-gallery/styles/css/image-gallery.css";



// export default function Buynow(){
//     const {id}=useParams()
// const [items, setitems]=useState(null);
//    useEffect(()=>{
//              fetch(`http://localhost:5000/api/products/${id}`)
//              .then(response=>response.json())
//              .then(data=>setitems(data))
//              .catch(error=>console.log(error))
//          },[id]);

//          if (!items) {
//   return <h2 className="text-center m-5">Loading...</h2>;
// }
// const images = [
//   {
//     original: items.photo1,
//     thumbnail: items.photo1,
//   },
//   {
//     original: items.photo2,
//     thumbnail: items.photo2,
//   },
//   {
//     original: items.photo3,
//     thumbnail: items.photo3,
//   },
// ];

// return(
//         <>
//     <div className="row  m-5">
//         <div class="col-6 ">
//         {/* <img src={items.photo1} width="100%" /> */}
//  <ImageGallery items={images} />

//         </div> 



//        <div class="col-6">
//        <h1 className="m-3">{items.title}</h1>
//        <i className="bi bi-star-fill  m-2 fs-3" style={{ color: "gold" }}></i>
//        <i className="bi bi-star-fill  m-2 fs-3" style={{ color: "gold" }}></i>
//        <i className="bi bi-star-fill  m-2 fs-3" style={{ color: "gold" }}></i>
//        <i className="bi bi-star-fill  m-2 fs-3" style={{ color: "gold" }}></i>
//        <i className="bi bi-star-fill  m-2 fs-3" style={{ color: "gold" }}></i>
// {/*       
//       <h1 className="m-3">price</h1>
//       <h3 className="m-3">
//   <span style={{ textDecoration: "line-through", color: "gray", marginRight: "10px" }}>
//     Rs. {items.MRP}
//   </span>
//   <span style={{ color: "red" }}>
//     Rs. {items.sellingprice}
//   </span>
// </h3> */}

       
// <h1 className="m-3">Price</h1>
// <h3 className="m-3">
//   <span style={{ textDecoration: "line-through", color: "gray", marginRight: "10px" }}>
//     Rs. {items.MRP}
//   </span>
//   <span style={{ color: "red", fontWeight: "bold" }}>
//     Rs. {items.sellingprice}
//   </span>
//   <span style={{ color: "green", marginLeft: "15px" }}>
//     ({Math.round(((items.MRP - items.sellingprice) / items.MRP) * 100)}% OFF)
//   </span>
// </h3>

//        <p className="m-3">Price Inclusive of all Taxes.</p>
//        <h3 className="m-3 mb-3">Select Size:</h3>
//   <div class="size-container m-3">
//     <div class="size-box">S</div>
//     <div class="size-box">M</div>
//     <div class="size-box">L</div>
//     <div class="size-box">XL</div>
//     <div class="size-box">XXL</div>
//     <div class="size-box">3XL</div>
//   </div>
//    <div className="size-container m-3 ">
//     <h4 className="m-2 d-inline-block me-5">SIZE GUIDE
// </h4>
//     <h4 className="m-2 d-inline-block"  >DELIVERY & RETURN</h4>
//    </div>
//      <button type="button" class="btn m-3 mb-5 fw-bold  btecart  btn-lg">
//           Add to cart
//         </button>
//         <h3 className="m-3 mb-4"> <i class="bi bi-truck me-2"></i>  We take 10-14 working days to ship out all orders.<br/> For expressshipping requests, WhatsApp<br/> +91 9137123542 first to check availability.</h3>
//         <h3 className="m-3 mb-4"><i class="bi bi-bag-check me-2"></i>Free shipping on all prepaid orders within India.</h3>
//         <h1 className="m-3  mt-5"><i class="bi bi-gear me-2"></i>Manufactured By: -</h1>
//         <h3 className="m-3">Disha Collections, 3, Empire Estate, Lokhandhwala Market, Andheri<br/> West, Mumbai- 400053, India.</h3>
//         <h3 className="m-3">Phone: 9137123542.
//         </h3>
//         <h3 className="m-3">Email: dcgallerymumbai@gmail.com</h3>



//        </div>
//        <div className="row">
//         <div className="col-12">
//             <h2>PRODUCT INFORMATION</h2>
//              <h2>{items.description}</h2>
//         </div>
//        </div>
//        <div class="row m-3 mb-4">
//         <div class="col-12" id="text-gray">
    
//         <h4 className="mb-4">This is a once piece kaftan dress</h4>
//         <h4 className="mb-4">Please note: the fabric is cotton based with denim look.
// </h4>
//         <h4 className="mb-4">Elevate your festive and occasionwear wardrobe with this stunning Denim Gold Kaftan Dress, crafted from soft cotton denim fabric. The rich kasab embroidery in gold tones adds regal charm, while intricate real mirror lace detailing enhances its ethnic elegance. Featuring a flattering straight-cut silhouette with a 15-inch side slit for ease and movement, this 55-inch-long one-piece kaftan dress is perfect for both intimate gatherings and grand celebrations.

// </h4>
//         <h2 className="mb-4">Product Details:</h2>
//         <h2 className="mb-4">{items.detalis}</h2>

//         <h4 className="mb-4">Style: One-piece kaftan dress with side slit</h4>

// <h4 className="mb-4 ">Fabric: Soft cotton (fabric is cotton based with denim look)</h4>

// <h4 className="mb-4">Work: Intricate kasab embroidery with real mirror lace detailing</h4>

// <h4 className="mb-4">Length: 55 inches ; sleeve length - 18 inches </h4>

// <h4 className="mb-4">Side Slit: 15 inches</h4>

// <h4 className="mb-4">Occasion: Festive, Ethnic Gatherings, Evening Wear</h4>


// <h4 className="mb-4">Wash care - We recommend "Dry Clean Only". </h4>

// <h4 className="mb-4">Color - blue grey.</h4>

// <h4 className="mb-4">Model - The model is 5'4 in height. Her bust is 35 inches and waist is 29 inches. She's wearing Medium (38 Size).</h4>

// <h4 className="mb-4">Picking a Size - This is comfort fit outfit. So for eg. your bust measurement is 40 inches, please opt for 42 Size (extra large) from our Size Chart.</h4>

// <h4 className="mb-4">Margins - Does this piece come with Margins? No.</h4>

// <h4 className="mb-4">Dispatch Time - 15-25 days, approximately.</h4>

// <h4 className="mb-4">Exchanges - We do size and design exchanges if informed within 72 hours of receiving the parcel (within India only). Please read the fine print on the product page for details.</h4>

// <h4 className="mb-4">Disclaimer - 10-12% of colour difference depends on the screen resolution of the device used by the client and camera lights. We would be unable to accept this as grounds for exchange or return.</h4>



//         </div>
//        </div>
      
//     </div>
        
   
//         </>
//     )
// }
// import { useState, useEffect } from "react";
import { useState, useEffect } from "react";

import { useParams } from "react-router-dom";
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/css/image-gallery.css";
import { useContext } from "react";
import { CartContext } from "./CartContext";

export default function Buynow() {
  const { id } = useParams();
  const [items, setitems] = useState(null);

  // new state for toggle
  const [showInfo, setShowInfo] = useState(true);
  const [showDetails, setShowDetails] = useState(false);

  const { addToCart }= useContext(CartContext);


  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL}/api/products/${id}`)
      .then((response) => response.json())
      .then((data) => setitems(data))
      .catch((error) => console.log(error));
  }, [id]);

  if (!items) {
    return <h2 className="text-center m-5">Loading...</h2>;
  }

  const images = [
    { original: items.photo1, thumbnail: items.photo1 },
    { original: items.photo2, thumbnail: items.photo2 },
    { original: items.photo3, thumbnail: items.photo3 },
  ];

  return (
    <>
      <div className="row m-5">
        {/* Left Side - Images */}
        <div className="col-6">
          <ImageGallery items={images} />
        </div>

        {/* Right Side - Product Info */}
        <div className="col-6">
          <h1 className="m-3">{items.title}</h1>

          {/* Static 5 star rating */}
          {[...Array(5)].map((_, i) => (
            <i
              key={i}
              className="bi bi-star-fill m-2 fs-3"
              style={{ color: "gold" }}
            ></i>
          ))}

          {/* Price Section */}
          <h1 className="m-3">Price</h1>
          <h3 className="m-3">
            <span
              style={{
                textDecoration: "line-through",
                color: "gray",
                marginRight: "10px",
              }}
            >
              Rs. {items.MRP}
            </span>
            <span style={{ color: "red", fontWeight: "bold" }}>
              Rs. {items.sellingprice}
            </span>
            <span style={{ color: "green", marginLeft: "15px" }}>
              (
              {Math.round(
                ((items.MRP - items.sellingprice) / items.MRP) * 100
              )}
              % OFF)
            </span>
          </h3>

          <p className="m-3">Price Inclusive of all Taxes.</p>

          {/* Sizes */}
          <h3 className="m-3 mb-3">Select Size:</h3>
          <div className="size-container m-3">
            {items.sizes && items.sizes.length > 0 ? (
              items.sizes.map((size, index) => (
                <div key={index} className="size-box">
                  {size}
                </div>
              ))
            ) : (
              <>
                <div className="size-box">S</div>
                <div className="size-box">M</div>
                <div className="size-box">L</div>
                <div className="size-box">XL</div>
                <div className="size-box">XXL</div>
                <div className="size-box">3XL</div>
              </>
            )}
          </div>

          <div className="size-container m-3">
            <h4 className="m-2 d-inline-block me-5">
              <i className="bi bi-bag-heart mr-2"></i>SIZE GUIDE
            </h4>
            <h4 className="m-2 d-inline-block">
              <i className="bi bi-truck m-2"></i>DELIVERY & RETURN
            </h4>
          </div>

          <button
            type="button"
            className="btn m-3 mb-5 fw-bold btecart btn-lg" 
            onClick={()=>addToCart(items)}
          >
            Add to cart
          </button>

          {/* Shipping / Info */}
          <h3 className="m-3 mb-4">
            <i className="bi bi-truck me-2"></i> We take 10-14 working days to
            ship out all orders. <br /> For express shipping requests, WhatsApp
            +91 9137123542 first to check availability.
          </h3>
          <h3 className="m-3 mb-4">
            <i className="bi bi-bag-check me-2"></i> Free shipping on all
            prepaid orders within India.
          </h3>

          {/* Manufacturer Info */}
          <h1 className="m-3 mt-5">
            <i className="bi bi-gear me-2"></i> Manufactured By: -
          </h1>
          <h3 className="m-3">
            Disha Collections, 3, Empire Estate, Lokhandhwala Market, Andheri
            <br /> West, Mumbai- 400053, India.
          </h3>
          <h3 className="m-3">Phone: 9137123542.</h3>
          <h3 className="m-3">Email: dcgallerymumbai@gmail.com</h3>
        </div>

        {/* Toggle Buttons */}
        <div className="row mt-5">
          <div className="col-6">
            <button
              className="btn btn-primary w-100"
              onClick={() => {
                setShowInfo(true);
                setShowDetails(false);
              }}
            >
              Product Information
            </button>
          </div>
          <div className="col-6">
            <button
              className="btn btn-secondary w-100"
              onClick={() => {
                setShowInfo(false);
                setShowDetails(true);
              }}
            >
              Details
            </button>
          </div>
        </div>

        {/* Product Information */}
        {showInfo && (
          <div className="row mt-4">
            <div className="col-12">
              <h2>PRODUCT INFORMATION</h2>
              <h2>{items.description}</h2>
            </div>
          </div>
        )}

        {/* Product Details */}
        {showDetails && (
          <div className="row m-3 mb-4 mt-4">
            <div className="col-12" id="text-gray">
              <h2>Details</h2>
              <h2 className="mb-4">{items.detalis}</h2>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

