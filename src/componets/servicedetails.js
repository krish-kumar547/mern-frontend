import { Link } from "react-router-dom"
import { useParams } from "react-router-dom"
import { useState, useEffect } from "react";
function ServiceProduct(props)
{
  return(
    <div class="col-lg-4 my-4 ">
        <div class="col-lg-10 offset-lg-1 ">
          <div class="image-container">
             <img src={props.pic1} alt="Default" class="default-img"/>
            <img src={props.pic2} alt="On Hover" class="hover-img"/> 
          </div>
          
          <div class="card-body text-center">
            <h5 class="mt-4">{props.name}</h5>
            <h6>Rs.{props.price}</h6>
            <Link to={`/buynow/${props.id}`}><button type="button" class="btn btn-outline-dark fw-bold">
                  SELECT SIZE/STYLE
                </button>
                </Link>
              
          </div>
        </div>
      </div>
  )
}

export default function Servicedetails(){

  const {id}=useParams();

   const [items, setitems]=useState([]);
   useEffect(()=>{
             fetch(`${process.env.REACT_APP_API_URL}/api/productbycategory/${id}`)
             .then(response=>response.json())
             .then(data=>setitems(data))
             .catch(error=>console.log(error))
         },[]);


    return(
        <> 
        
       <div class="row mt-4 ">

{items.length > 0 ? (
  items.map((item, index) => (


    <ServiceProduct id={item._id} pic1={item.photo1} pic2={item.photo2} name={item.title} price= {item.MRP}/>

  ))) : (
  <p className="text-center">Loading products...</p>
)}

    {/* <ServiceProduct/>
    <ServiceProduct/>
    <ServiceProduct/>
    <ServiceProduct/>
    <ServiceProduct/>
    <ServiceProduct/>
    <ServiceProduct/>
    <ServiceProduct/>
    <ServiceProduct/> */}
      
    
  </div> 






        </>
    )
}