import { useState, useEffect } from "react"
import { Link } from "react-router-dom"


export default function Blog(){
   const[title,settitle]=useState("")

   const[description,setdescription]=useState("")

   const[photo,setphoto]=useState("")
   const [photopath, setphotopath]=useState("")

   

   
   const[details,setdetails]=useState("")
   const [category, setcategory]=useState("")


  const [editId, setEditId]= useState("")
   const [items, setitems]=useState([]);
       useEffect(()=>{
           fetch(`${process.env.REACT_APP_API_URL}/api/Blog`)
           .then(response=>response.json())
           .then(data=>setitems(data))
           .catch(error=>console.log(error))
       },[items]);        

//           const handleSizeChange = (e) => {
//   const value = e.target.value;
//   if (e.target.checked) {
//     setSizes((prev) => [...prev, value]);
//   } else {
//     setSizes((prev) => prev.filter((size) => size !== value));
//   }
// };

   
useEffect(()=>{
    handlephoto1(photo)
   },[photo]);

   
      


         const handlephoto1= async (photo)=>{
    const data=new FormData();
    data.append('file',photo);
    data.append('upload_preset','clothing');
    data.append('cloud_name','diwua0l0n');
    await fetch('https://api.cloudinary.com/v1_1/diwua0l0n/image/upload',
        {
            method:'POST',
            body:data
        }
    ).then(res=>res.json())
    .then(data=>{setphotopath(data.url)})
   }

   
   

   const handlesubmit= async (e)=>{
    e.preventDefault()
    const formdata=JSON.stringify({
      "title":title,

      "description":description,

      "photo":photopath,
      
      "details":details,
      
      "category":category,
    });
    try{
        if(editId)
      {
          const reponse=await fetch(`${process.env.REACT_APP_API_URL}/api/updateBlog/${editId}`,{
                headers:{'Content-Type':'application/json'},
                method:'put',
                body: formdata,
              }
            )
            if(reponse.ok){
              alert('Blog Updated')
              setitems(items.map(item=>item._id === editId ? { ...item, title, photo: photopath } : item))
              setEditId(null)
              
            }
            else{
              alert('Error')
            }
      }
      else
      {
      const reponse=await fetch(`${process.env.REACT_APP_API_URL}/api/insertBlog`,{
        headers:{'Content-Type':'application/json'},
        method:'post',
        body: formdata,
      }
    )
    if(reponse.ok){
      alert('Blog Added')
    }
    else{
      alert('Error')
    }
}
    }
    catch(error){

      console.log(error)
    }
    console.log(formdata)
  
}
const handleDelete=async(id)=>{
  if(!window.confirm('Are you sure to delete this blog?')) return;
  try{
    const response=await fetch(`${process.env.REACT_APP_API_URL}/api/deleteBlog/${id}`,{
      method:'DELETE',
    });
    if(response.ok)
    {
      alert('Blog deleted');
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
       
          {/* <!-- Main --> */}
        <main class="py-6 bg-surface-secondary">
            <div class="container-fluid">
                {/* <!-- Card stats --> */}
                <div class="row g-6 mb-6">
                    
                <div class="card shadow border-0 mb-7">
                    <div class="card-header">
                        <h5 class="mb-0">Blogs</h5>
                    </div>
                    <div class="">
                    
                       <form onSubmit={handlesubmit}>
       
        <div className="row">
         <div className="col">
      <label class="text-success" > Title</label>
    <input type="text" class="form-control" placeholder="Title" value={title} onChange={(e)=>settitle(e.target.value)} 
     />

         </div>
        </div>


            <div className="row">
         <div className="col">
      <label class="text-success" > Category</label>
     <input type="text" class="form-control" placeholder="Title" value={category} onChange={(e)=>setcategory(e.target.value)} 
     />
         </div>
        </div>
       

        <div className="row">
         <div className="col">
      <label class="text-success" > Description</label>
    <textarea class="form-control" placeholder="Title" value={description} onChange={(e)=>setdescription(e.target.value)}  ></textarea>

         </div>
        </div>


    


    
              <div className="row">
         <div className="col">
      <label class="text-succes" > Picture</label>
    <input type="file" class="form-control" placeholder=" upload picture"  onChange={(e)=>setphoto(e.target.files[0])} />

         </div>
        </div>  


         

        
  



<div className="row">
         <div className="col">
      <label class="text-success" > Details</label>
    <textarea class="form-control" placeholder="details" value={details} onChange={(e)=>setdetails(e.target.value)}  ></textarea>

         </div>
        </div>


   <div className="row py-4">
    <div className="col">
        <button className="sharp btn btn-primary" >Submit</button>
        
    </div>
   </div>

                       </form>





                      
                    </div>
                    
                </div>
    <div class="card shadow border-0 mb-7">
                    <div class="card-header">
                        <h5 class="mb-0">View Blogs</h5>
                    </div>
                    <div class="table-responsive">
                        <table class="table table-hover table-nowrap table-bordered">
                            <thead class="thead-light">
                                <tr>
                                    <th scope="col">Srno</th>
                                    <th scope="col">Title</th>
                                    <th scope="col">Photo</th>
                                     <th scope="col">Details</th>
                                      <th scope="col">category</th>
                                      <th scope="col">description</th>

                  <th scope="col">Delete</th>

                  <th scope="col">Update</th>

                                </tr>
                            </thead>
                            <tbody>
{items.map((item, index)=>(
<tr>
    <td>{index+1}</td>
    <td>{item.title}</td>
    <td><img src={item.photo} width="50"  /></td>
     <td>{item.details}</td>
      <td>{item.category}</td>
       <td>{item.description}</td>

    <td>
    <button type="button" class="btn btn-danger fw-bold m-3" onClick={()=>handleDelete(item._id)}>
                     <i class="bi bi-trash3-fill"></i>
                       </button>
                       </td>
                       <td>
    <button type="button" class="btn btn-warning fw-bold m-3" onClick={()=>{
      setEditId(item._id); settitle(item.title); setphotopath(item.photo)
      }} >
                     <i class="bi bi-pencil-fill"></i>
                       </button>
                       </td>
</tr>

))}

                            </tbody>
                        </table>

</div>


          </div>          






          </div>
            </div>
        </main>
    

        










          
          
      
    

        
      
        
        </>
    )
}