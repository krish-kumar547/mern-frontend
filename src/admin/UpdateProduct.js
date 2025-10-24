import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { useParams, useNavigate } from "react-router-dom"


export default function UpdateProduct(){

    const {id}= useParams();
    const navigate=useNavigate()

   const[title,settitle]=useState("")
   const[description,setdescription]=useState("")

   const[photo1,setphoto1]=useState("")
   const [photopath1, setphotopath1]=useState("")

   const[photo2,setphoto2]=useState("")
   const [photopath2, setphotopath2]=useState("")

   const[photo3,setphoto3]=useState("")
   const [photopath3, setphotopath3]=useState("")

   const[mrp,setmrp]=useState("")
   const[sellingprice,setsellingprice]=useState("")
   const[sizes,setSizes]=useState([])
   const[details,setdetails]=useState("")
   const [selcategory, setSelcategory]=useState("")


  
   const [catitems, setcatitems]=useState([]);
       useEffect(()=>{
           fetch(`${process.env.REACT_APP_API_URL}/api/categories`)
           .then(response=>response.json())
           .then(data=>setcatitems(data))
           .catch(error=>console.log(error))
       },[catitems]);        

          const handleSizeChange = (e) => {
  const value = e.target.value;
  if (e.target.checked) {
    setSizes((prev) => [...prev, value]);
  } else {
    setSizes((prev) => prev.filter((size) => size !== value));
  }
};

  useEffect(() => {
    // fetch product details by ID
    fetch(`${process.env.REACT_APP_API_URL}/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        settitle(data.title);
        setdescription(data.description);
        setmrp(data.MRP);
        setsellingprice(data.sellingprice);
        setdetails(data.details);
        setSizes(data.sizes);
        setSelcategory(data.category?._id || "");
        setphoto1(data.photo1);
        setphoto2(data.photo2);
        setphoto3(data.photo3);
      })
      .catch((err) => console.log(err));
  }, [id]);

   
useEffect(()=>{
    handlephoto1(photo1)
   },[photo1]);

   useEffect(()=>{
       handlephoto2(photo2)
      },[photo2]);
   
      useEffect(()=>{
          handlephoto3(photo3)
         },[photo3]);
      


         const handlephoto1= async (photo1)=>{
    const data=new FormData();
    data.append('file',photo1);
    data.append('upload_preset','clothing');
    data.append('cloud_name','diwua0l0n');
    await fetch('https://api.cloudinary.com/v1_1/diwua0l0n/image/upload',
        {
            method:'POST',
            body:data
        }
    ).then(res=>res.json())
    .then(data=>{setphotopath1(data.url)})
   }

   const handlephoto2= async (photo2)=>{
    const data=new FormData();
    data.append('file',photo2);
    data.append('upload_preset','clothing');
    data.append('cloud_name','diwua0l0n');
    await fetch('https://api.cloudinary.com/v1_1/diwua0l0n/image/upload',
        {
            method:'POST',
            body:data
        }
    ).then(res=>res.json())
    .then(data=>{setphotopath2(data.url)})
   }


   const handlephoto3= async (photo3)=>{
    const data=new FormData();
    data.append('file',photo3);
    data.append('upload_preset','clothing');
    data.append('cloud_name','diwua0l0n');
    await fetch('https://api.cloudinary.com/v1_1/diwua0l0n/image/upload',
        {
            method:'POST',
            body:data
        }
    ).then(res=>res.json())
    .then(data=>{setphotopath3(data.url)})
   }


   const handlesubmit= async (e)=>{
    e.preventDefault()
    const formdata=JSON.stringify({
      "title":title,
      "description":description,
      "photo1":photopath1,
      "photo2":photopath2,
      "photo3":photopath3,
      "MRP":mrp,
     "sellingprice":sellingprice,
      "details":details,
      "sizes":sizes,
      "category":selcategory
    });
    try{

      
        const response=await fetch(`${process.env.REACT_APP_API_URL}/api/updateproduct/${id}`,{
                headers:{'Content-Type':'application/json'},
                method:'put',
                body: formdata,
              }
            )
            if( response.ok){
              alert('Product Updated')
            navigate('/dashboard/viewproduct')
              
            }
      
    }
    catch(error){

      console.log(error)
    }
    console.log(formdata)
  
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
                        <h5 class="mb-0">Product</h5>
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
     <select
      className="form-control"
      value={selcategory}
      onChange={(e) => setSelcategory(e.target.value)}
    >
      <option value="">-- Select Category --</option>
      {catitems.map((cat) => (
        <option key={cat._id} value={cat._id}>
          {cat.title}
        </option>
      ))}
    </select>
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
      <label class="text-succes" > Picture1</label>
    <input type="file" class="form-control" placeholder=" upload picture1"  onChange={(e)=>setphoto1(e.target.files[0])} />

         </div>
        </div>  


         <div className="row">
         <div className="col">
      <label class="text-" > Picture2</label>
    <input type="file" class="form-control" placeholder=" upload picture2"  onChange={(e)=>setphoto2(e.target.files[0])}  />

         </div>
        </div>  


         <div className="row">
         <div className="col">
      <label class="text-" > Picture3</label>
    <input type="file" class="form-control" placeholder=" upload picture3"  onChange={(e)=>setphoto3(e.target.files[0])}  />

         </div>
        </div>  
  
    <div className="row">
         <div className="col">
      <label class="text-success" > MRP</label>
    <input type="text" class="form-control" placeholder="mrp" value={mrp} onChange={(e)=>setmrp(e.target.value)}  />

         </div>
        </div>
  
<div className="row">
         <div className="col">
      <label class="text-success" > Sellingprice</label>
    <input type="text" class="form-control" placeholder="sellingprice" value={sellingprice} onChange={(e)=>setsellingprice(e.target.value)}  />

         </div>
        </div>


<div class="row">
  <div className="co">
    <label className="text-success">Available Sizes</label>
    <br/>
    <input type="checkbox" value="XS" checked={sizes.includes("XS")} onChange={handleSizeChange} /> <label>XS</label>&nbsp;&nbsp;
<input type="checkbox" value="S" checked={sizes.includes("S")} onChange={handleSizeChange} /> <label>S</label>&nbsp;&nbsp;
<input type="checkbox" value="M" checked={sizes.includes("M")} onChange={handleSizeChange} /> <label>M</label>&nbsp;&nbsp;
<input type="checkbox" value="L" checked={sizes.includes("L")} onChange={handleSizeChange} /> <label>L</label>&nbsp;&nbsp;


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
        <button className="sharp btn btn-primary" >Update</button>
        
    </div>
   </div>

                       </form>

                 <Link to="/dashboard/viewproduct"> <button className="btn btn-warning mb-4">View All Products</button>
                 </Link>





                      
                    </div>
                    
                </div>
              

          </div>
            </div>
        </main>
    

        










          
          
      
    

        
      
        
        </>
    )
}