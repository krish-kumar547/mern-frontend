import { useEffect, useState } from "react"


export default function Category(){
   const[title,settitle]=useState("")
   const[photo,setphoto]=useState("")
   const [photopath, setphotopath]=useState("")
   

const [editId, setEditId]= useState("")
    const [items, setitems]=useState([]);
       useEffect(()=>{
           fetch(`${process.env.REACT_APP_API_URL}/api/categories`)
           .then(response=>response.json())
           .then(data=>setitems(data))
           .catch(error=>console.log(error))
       },[items]);

   useEffect(()=>{
    if(photo){
    handlephoto(photo)
    }
   },[photo]);

   const handlephoto= async (photo)=>{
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
      "photo":photopath
    });
    try{
      if(editId)
      {
          const reponse=await fetch(`${process.env.REACT_APP_API_URL}/api/updateCategory/${editId}`,{
                headers:{'Content-Type':'application/json'},
                method:'put',
                body: formdata,
              }
            )
            if(reponse.ok){
              alert('Category Updated')
              setitems(items.map(item=>item._id === editId ? { ...item, title, photo: photopath } : item))
              setEditId(null)
              
            }
            else{
              alert('Error')
            }
      }
      else{
              const reponse=await fetch(`${process.env.REACT_APP_API_URL}/api/insertcategory`,{
                headers:{'Content-Type':'application/json'},
                method:'post',
                body: formdata,
              }
            )
            if(reponse.ok){
              alert('Category Added')
              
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
    // clear form
  settitle("");
  setphoto("");
  setphotopath("");
}

const handleDelete=async(id)=>{
  if(!window.confirm('Are you sure to delete this category?')) return;
  try{
    const response=await fetch(`${process.env.REACT_APP_API_URL}/api/deleteCategory/${id}`,{
      method:'DELETE',
    });
    if(response.ok)
    {
      alert('Category deleted');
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
                    
                <div class="card shadow border-0 mb-1">
                    <div class="card-header">
                        <h5 class="mb-0">Category</h5>
                    </div>
                    <div class="">
                    
                       <form onSubmit={handlesubmit}>
       
        <div className="row">
         <div className="col">
      <label class="text-success" > Title</label>
    <input type="text" class="form-control" placeholder="Title" value={title} onChange={(e)=>settitle(e.target.value)}  />

         </div>
        </div>
    
              <div className="row">
         <div className="col">
      <label class="text-" > pictures</label>
    <input type="file" class="form-control" placeholder=" upload pictures"  onChange={(e)=>setphoto(e.target.files[0])}  />

         </div>
        </div>  

   <div className="row py-4">
    <div className="col">
        <button className="sharp btn btn-primary"  >{editId?'Update':'Submit'}</button>

    </div>
   </div>



                       </form>


                      
                    </div>
                    
                </div>

<div class="card shadow border-0 mb-7">
                    <div class="card-header">
                        <h5 class="mb-0">View Categories</h5>
                    </div>
                    <div class="table-responsive">
                        <table class="table table-hover table-nowrap table-bordered">
                            <thead class="thead-light">
                                <tr>
                                    <th scope="col">Srno</th>
                                    <th scope="col">Title</th>
                                    <th scope="col">Photo</th>
                                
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