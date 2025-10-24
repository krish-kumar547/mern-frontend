// import { useState, useEffect } from "react";

// export default function Blog() {
//   const [items, setItems] = useState([]);

//   useEffect(() => {
//     fetch("http://localhost:5000/api/categories")
//       .then((response) => response.json())
//       .then((data) => setItems(data))
//       .catch((error) => console.log(error));
//   }, []);

//   // Reusable BlogCard Component (same file me)
//   const BlogCard = ({ type, title, description, hiddenText, image, video }) => {
//     return (
//       <div className="row g-0 border-bottom mb-3 mt-2">
//         <div className="col-md-4">
//           {video ? (
//             <iframe
//               width="350px"
//               height="315"
//               src={video}
//               title="YouTube video player"
//               frameBorder="0"
//               allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
//               referrerPolicy="strict-origin-when-cross-origin"
//               allowFullScreen
//             ></iframe>
//           ) : (
//             <img src={image} alt={title} width="90%" height="300px" />
//           )}
//         </div>
//         <div className="col-md-6">
//           <div className="card-body">
//             <h6>{type}</h6>
//             <p className="pt-1">{description}</p>
//             <h4 className="pt-1">{title}</h4>
//             <p className="hidden">{hiddenText}</p>
//             <div className="text-dark fw-bold">READ MORE+</div>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   return (
//     <div className="container-fluid">
//       <div className="row mx-5 m-5 p-3 px-5">
//         <div className="card mb-3" style={{ maxWidth: "1800px" }}>
//           <div className="card-group">

//             {/* Static Blogs */}
//             <BlogCard
//               type="NEWS"
//               title="SUMMER COLLECTION"
//               description="Summer is just around the corner, which means it’s time to update our wardrobes with the latest fashion trends."
//               hiddenText="One of the biggest trends this summer is bright and bold colors..."
//               image="https://www.mychicobsession.com/wp-content/uploads/2021/07/Woman-wearing-blue-floral-dresss-in-field-scaled.jpg"
//             />

//             <BlogCard
//               type="DISCOUNT"
//               title="BEST GIFTS FOR HOLIDAYS"
//               description="The holidays session is a time for joy, celebration and giving. Finding the perfect gift for your loved ones can be a challenge..."
//               hiddenText="For the foodie on your list, consider giving a gourmet food basket..."
//               image="https://m.media-amazon.com/images/I/8101WUQa74L._SL1500_.jpg"
//             />

//             <BlogCard
//               type="PROMO"
//               title="GIGI HADID SHOW OUR NEW LUXURY COLLECTION"
//               description="Fashion icon Gigi Hadid has once again taken the fashion world by storm with her latest collection..."
//               hiddenText="The collection features a range of pieces perfect for any occasion..."
//               video="https://www.youtube.com/embed/6IKU6vmOMac?si=rhQU0RUFXO5eU9X6"
//             />

//             <BlogCard
//               type="NEW"
//               title="NEW TRENDS IN CLOTHES INDUSTRY IN 2023"
//               description="The fashion industry is always evolving, and 2023 is no exception. Here are some of the latest fashion trends."
//               hiddenText="Bright colors: Bold and vibrant hues are making a comeback in 2023..."
//               image="https://images.unsplash.com/photo-1617922001439-4a2e6562f328?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0"
//             />

//             {/* Dynamic Blogs from API */}
//             {items.map((item, index) => (
//               <BlogCard
//                 key={index}
//                 type={item.categoryType || "CATEGORY"}
//                 title={item.title}
//                 description={item.description || "No description available"}
//                 hiddenText={item.extraInfo || ""}
//                 image={item.photo || "https://via.placeholder.com/300"}
//               />
//             ))}

//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }








//  {/* <p class="">Summer is just around the corner, which means it’s time to update our wardrobes with the
//                   latest fashion trends. </p> */}


// //                   <p class="hidden">One of the biggest trends this summer is bright and bold colors. Designers are bringing back the classic primary colors such as red, blue, and yellow in a big way. You can expect to see dresses, tops, and skirts in bold shades that make a statement.

// // </p>



// import { useState, useEffect } from "react";

// export default function Blog() {
//   const [items, setItems] = useState([]);

//   useEffect(() => {
//     fetch("http://localhost:5000/api/Blog")
//       .then((response) => response.json())
//       .then((data) => setItems(data))
//       .catch((error) => console.log(error));
//   }, []);

//   return (
//     <>
//       <div className="container-fluid">
//         <div className="row mx-5 m-5 p-3 px-5">
//           <div className="card mb-3" style={{ maxWidth: "1800px" }}>
//             <div className="card-group">

//               {/* Dynamic Blogs from API */}
//               {items.length > 0 ? (
//                 items.map((item, index) => (
//                   <div
//                     className="row g-0 border-bottom mb-3 mt-2"
//                     key={item._id || index}
//                   >
//                     <div className="col-md-4">
//                       <img
//                         src={item.photo}
//                         width="90%"
//                         height="300px"
//                         alt={item.title}
//                       />
//                     </div>
//                     <div className="col-md-6">
//                       <div className="card-body">
//                         <h6>{item.category}</h6>
//                         <p>{item.details}</p>
//                         <h4 className="pt-1">{item.title}</h4>
//                         <p className="hidden">{item.description}</p>
//                       </div>
//                     </div>
//                   </div>
//                 ))
//               ) : (
//                 <p className="text-center">Loading blogs...</p>
//               )}

//               {/* Static Blog 1 */}
//               <div className="row g-0 border-bottom mb-3">
//                 <div className="col-md-4">
//                   <img
//                     src="https://m.media-amazon.com/images/I/8101WUQa74L._SL1500_.jpg"
//                     width="90%"
//                     height="300px"
//                     alt="Holiday Gift"
//                   />
//                 </div>
//                 <div className="col-md-6">
//                   <div className="card-body">
//                     <h6>DISCOUNT</h6>
//                     <p className="pt-1">
//                       The holidays session is a time for joy, celebration and
//                       giving. Finding the perfect gift for your loved ones can
//                       be a challenge...
//                     </p>
//                     <h4>BEST GIFTS FOR HOLIDAYS</h4>
//                     <p className="hidden">
//                       For the foodie on your list, consider giving a gourmet
//                       food basket...
//                     </p>
//                     <div className="text-dark fw-bold">READ MORE+</div>
//                   </div>
//                 </div>
//               </div>

//               {/* Static Blog 2 (with video) */}
//               <div className="row g-0 border-bottom mb-3">
//                 <div className="col-md-4">
//                   <iframe
//                     width="350px"
//                     height="315"
//                     src="https://www.youtube.com/embed/6IKU6vmOMac?si=rhQU0RUFXO5eU9X6"
//                     title="YouTube video player"
//                     frameBorder="0"
//                     allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
//                     referrerPolicy="strict-origin-when-cross-origin"
//                     allowFullScreen
//                   ></iframe>
//                 </div>
//                 <div className="col-md-6">
//                   <div className="card-body">
//                     <h6>PROMO</h6>
//                     <p>
//                       Fashion icon Gigi Hadid has once again taken the fashion
//                       world by storm...
//                     </p>
//                     <h4 className="px-1 mx-1">
//                       GIGI HADID SHOW OUR NEW LUXURY <br /> COLLECTION
//                     </h4>
//                     <p className="hidden">
//                       The collection features a range of pieces perfect for any
//                       occasion...
//                     </p>
//                     <div className="text-dark fw-bold">READ MORE+</div>
//                   </div>
//                 </div>
//               </div>

//               {/* Static Blog 3 */}
//               <div className="row g-0">
//                 <div className="col-md-4">
//                   <img
//                     src="https://images.unsplash.com/photo-1617922001439-4a2e6562f328?w=600&auto=format&fit=crop&q=60"
//                     alt="Trends 2023"
//                     width="90%"
//                     height="300px"
//                   />
//                 </div>
//                 <div className="col-md-6">
//                   <div className="card-body">
//                     <h6>NEW</h6>
//                     <p>
//                       The fashion industry is always evolving, and 2023 is no
//                       exception...
//                     </p>
//                     <h4>NEW TRENDS IN CLOTHES INDUSTRY IN 2023</h4>
//                     <p className="hidden">
//                       Bright colors: Bold and vibrant hues are making a comeback
//                       in 2023...
//                     </p>
//                     <div className="text-dark fw-bold">READ MORE+</div>
//                   </div>
//                 </div>
//               </div>

//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }


import { useState, useEffect } from "react";
import "./Blog.css";

export default function Blog() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL}/api/Blog`)
      .then((res) => res.json())
      .then((data) => setItems(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="container-fluid blog-section py-5">
      <div className="row justify-content-center">
        <div className="col-11 col-lg-10">
          <h2 className="text-center mb-5 fw-bold">Latest Fashion & Style Updates</h2>

          {/* Dynamic Blogs */}
          {items.length > 0 &&
            items.map((item, index) => (
              <div className="row g-0 mb-5 shadow-sm rounded-4 blog-card" key={item._id || index}>
                <div className="col-md-4">
                  <img
                    src={item.photo}
                    className="img-fluid rounded-start"
                    alt={item.title}
                    style={{ height: "300px", objectFit: "cover" }}
                  />
                </div>
                <div className="col-md-8">
                  <div className="card-body">
                    <h6 className="text-muted">{item.category}</h6>
                    <h4 className="fw-bold">{item.title}</h4>
                    <p>{item.details}</p>
                    <p className="text-truncate">{item.description}</p>
                    <div className="read-more text-primary fw-bold">READ MORE →</div>
                  </div>
                </div>
              </div>
            ))}

          {/* Static Blog 1 */}
          <div className="row g-0 mb-5 shadow-sm rounded-4 blog-card">
            <div className="col-md-4">
              <img
                src="https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=60"
                className="img-fluid rounded-start"
                alt="Summer Styles"
                style={{ height: "300px", objectFit: "cover" }}
              />
            </div>
            <div className="col-md-8">
              <div className="card-body">
                <h6 className="text-muted">TRENDING</h6>
                <h4 className="fw-bold">Summer 2025 Must-Have Styles</h4>
                <p>
                  Stay fresh this summer with breathable fabrics and vibrant colors. Discover essential outfits for every occasion, from beach to brunch.
                </p>
                <div className="read-more text-primary fw-bold">READ MORE →</div>
              </div>
            </div>
          </div>

          {/* Static Blog 2 (Video Blog) */}
          <div className="row g-0 mb-5 shadow-sm rounded-4 blog-card">
            <div className="col-md-4">
              <iframe
                width="100%"
                height="300px"
                src="https://www.youtube.com/embed/1GqkDhvWqRU"
                title="Fashion Tutorial"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <div className="col-md-8">
              <div className="card-body">
                <h6 className="text-muted">STYLE GUIDE</h6>
                <h4 className="fw-bold">How to Mix & Match Patterns Like a Pro</h4>
                <p>
                  Learn expert tips to combine prints, textures, and colors effortlessly. Upgrade your wardrobe and stand out with confidence.
                </p>
                <div className="read-more text-primary fw-bold">WATCH NOW →</div>
              </div>
            </div>
          </div>

          {/* Static Blog 3 */}
          <div className="row g-0 mb-5 shadow-sm rounded-4 blog-card">
            <div className="col-md-4">
              <img
                src="https://images.unsplash.com/photo-1555529771-1e7ee11b8f09?auto=format&fit=crop&w=600&q=60"
                className="img-fluid rounded-start"
                alt="Winter Collection"
                style={{ height: "300px", objectFit: "cover" }}
              />
            </div>
            <div className="col-md-8">
              <div className="card-body">
                <h6 className="text-muted">NEW</h6>
                <h4 className="fw-bold">Winter Collection 2025 Sneak Peek</h4>
                <p>
                  Cozy, stylish, and bold — get a glimpse of the upcoming winter trends. Layer your outfits with chic coats, boots, and scarves.
                </p>
                <div className="read-more text-primary fw-bold">READ MORE →</div>
              </div>
            </div>
          </div>

          {/* Static Blog 4 */}
          <div className="row g-0 mb-5 shadow-sm rounded-4 blog-card">
            <div className="col-md-4">
              <img
                src="https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=600&q=60"
                className="img-fluid rounded-start"
                alt="Accessories Trends"
                style={{ height: "300px", objectFit: "cover" }}
              />
            </div>
            <div className="col-md-8">
              <div className="card-body">
                <h6 className="text-muted">ACCESSORIES</h6>
                <h4 className="fw-bold">Top Accessories to Elevate Your Look</h4>
                <p>
                  From statement bags to minimalist jewelry, discover must-have accessories that complement any outfit and make heads turn.
                </p>
                <div className="read-more text-primary fw-bold">READ MORE →</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
