import { useState,useEffect } from "react";
import { Link } from "react-router-dom";

export default function Viewproduct(){
     const [items, setitems]=useState([]);
              useEffect(()=>{
                  fetch(`${process.env.REACT_APP_API_URL}/api/products`)
                  .then(response=>response.json())
                  .then(data=>setitems(data))
                  .catch(error=>console.log(error))
              },[items]);
    
const handleDelete=async(id)=>{
  if(!window.confirm('Are you sure to delete this product?')) return;
  try{
    const response=await fetch(`${process.env.REACT_APP_API_URL}/api/deleteproduct/${id}`,{
      method:'DELETE',
    });
    if(response.ok)
    {
      alert('product deleted');
      setitems(items.filter(item => item._id !== id))

    }
    else
    {
      alert("ERROR");
    }
  }
  catch(err)
  {
    alert(err);
  }
}



    return(
        <>
        

<div class="card shadow border-0 mb-7">
                    <div class="card-header">
                        <h5 class="mb-0">View product</h5>
                    </div>
                    <div class="table-responsive">
                        <table class="table table-hover table-nowrap table-bordered">
                            <thead class="thead-light">
                                <tr>
                                    <th scope="col">Srno</th>
                                    <th scope="col">Title</th>
                             
                                    <th scope="col">Photo1</th>
                                    <th scope="col">Photo2</th>
                                     <th scope="col">Photo3</th>
                                      <th scope="col">MRP</th>
                                       <th scope="col">sellingprice</th>
                                       {/* <th scope="col">Description</th>
                                        <th scope="col">Details</th> */}
                            <th scope="col">Sizes</th>
                            <th scope="col">Category</th>

                              <th scope="col">Delete</th>

                              <th scope="col">Update</th>

                                </tr>
                            </thead>
                            <tbody>
{items.map((item, index)=>(
<tr>
    <td>{index+1}</td>
    <td>{item.title}</td>
    <td><img src={item.photo1} width="50"  /></td>
     <td><img src={item.photo2} width="50"  /></td>
      <td><img src={item.photo3} width="50"  /></td>
     <td>{item.MRP}</td>
      <td>{item.sellingprice}</td>
      {/* <td>{item.description}</td>

       <td>{item.details}</td> */}
       <td>{item.sizes.join(',')}</td>
       <td>{item.category.title}</td>
       <td>
    <button type="button" class="btn btn-danger fw-bold m-3" onClick={()=>handleDelete(item._id)}>
                     <i class="bi bi-trash3-fill"></i>
                       </button>
                       </td>
  <td>
    <Link to={`/dashboard/updateproduct/${item._id}`}><button type="button" class="btn btn-warning fw-bold m-3">
                     <i class="bi bi-pencil-fill"></i>
                       </button></Link>
                       </td>
   
</tr>

))}

                            </tbody>
                        </table>

</div>
</div>


 </>
    )
}