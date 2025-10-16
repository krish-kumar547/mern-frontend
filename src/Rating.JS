// import React from "react";
// import "bootstrap-icons/font/bootstrap-icons.css";

// export default function Rating({ rating = 0, total = 5 }) {
//   return (
//     <div>
//       {[...Array(total)].map((_, i) => (
//         <i
//           key={i}
//           className={`bi ${i < rating ? "bi-star-fill" : "bi-star"} fs-3`}
//           style={{ color: i < rating ? "#FFD700" : "#ccc", marginRight: "3px" }}
//         ></i>
//       ))}
//       <span style={{ marginLeft: "8px", fontWeight: "600" }}>
//         {rating}/{total}
//       </span>
//     </div>
//   );
// }
import React from "react";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function Rating({ rating = 0, total = 5 }) {
  return (
    <div>
      {[...Array(total)].map((_, i) => (
        <i
          key={i}
          className={`bi ${i < rating ? "bi-star-fill" : "bi-star"} fs-3`}
          style={{ color: i < rating ? "#FFD700" : "#ccc", marginRight: "3px" }}
        ></i>
      ))}
      <span style={{ marginLeft: "8px", fontWeight: "600" }}>
        {rating}/{total}
      </span>
    </div>
  );
}
