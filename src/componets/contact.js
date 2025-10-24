
import { useState } from "react"

export default function Contact(){

  const [name, setname]= useState("")
  const [email, setemail]= useState("")
  const [message, setmessage]=useState("")

  const handlesubmit=async ()=>{
    const formdata=JSON.stringify({
      "name":name,
      "email":email,
      "message":message
    });

    try{
      const reponse=await fetch(`${process.env.REACT_APP_API_URL}/api/insertcontact`,{
        headers:{'Content-Type':'application/json'},
        method:'post',
        body: formdata,
      }
    )
    if(reponse.ok){
      alert('Form submitted')
    }
    else{
      alert('Error')
    }
    }
    catch(error){

      console.log(error)
    }
    console.log(formdata)
  }
    return(
      
        <>
      
         <div class="cantainer-fulid-function">
          <hr></hr>
        {/* <div class="row mt-5">
  <div class="col-lg-12">
    <h2 class="text-center ">
      CONTACTS
    </h2>
    <hr></hr>
  </div>
  
   
</div> */}

    <div class="row mx-5 px-5 mt-5">
    <div class="col-lg-5">

        <h2 class="mb-3 fw-bold">Send Your Question</h2>
    <label class="mb-1 mt-3" > Your Name</label>
    <input type="text" class="form-control mb-3" placeholder="Enter Name" required  onChange={(e)=>setname(e.target.value)}  />

<label class="mb-1 mt-3"> Your Email</label>
    <input type="Email" class="form-control mb-3"
    placeholder="Enter email" required onChange={(e)=>setemail(e.target.value)} />

     <label class="mb-1 mt-3"> Your Message</label>
    <textarea class="form-control mb-3" rows="7" onChange={(e)=>setmessage(e.target.value)} ></textarea>

    <button type="button" class=" btn btn-outline-dark mb-3" onClick={handlesubmit}>send </button>
    </div>


     <div class="col-lg-7 " id="space">
        <h2 class="mb-4 fw-bold"> Address</h2>
    <p><i class="bi bi-geo-alt"></i>
   725 5th Ave, New York, NY 10022, USA</p>

    <h3 class="mb-4">Phones
</h3>
<p><i class="bi bi-telephone "></i>98881 17432<br/><i class="bi bi-telephone"></i>
3846 40040</p>


 <h3 class="mb-4">Email</h3>
        <p> <i class="bi bi-envelope mx-1"></i>krishkumar@gmail.com</p>
        <h3 class="mb-4"> working hour
        </h3>
        <p><i class="bi bi-clock-history mx-1"></i>Mon-Fri: 10:00 - 18:00
</p>
<h3 class="mb-4"> Follow us</h3>
<i class="bi bi-facebook " ></i>
      <i class="bi bi-instagram m-3" ></i>
      <i class="bi bi-google"></i>
    


     </div>
</div>
<div class="container">
<div class="row mt-5 mb-5" id="box">
<div class="col">
   <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3447.816373228682!2d74.95378337535175!3d30.213787974838834!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391732a37a147d93%3A0xef480ed6ce926c!2sAjit%20Rd%2C%20Bathinda%2C%20Punjab%20151001!5e0!3m2!1sen!2sin!4v1751872468841!5m2!1sen!2sin"
    width="100%" height="450px" allowfullscreen="Yes" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      </div>
</div>
</div>

{/* <div class="row mt-4">
      <div class="col-lg-12">
        <div class=" last">
          <img src="k4.jpg" height="600px" width="100%" />
           <div class="end">
            <h3 class="mt-5"><i class=" bi bi-envelope mt-4">verse couture</i></h3>
            <h3 class="mt-4"> <i class="bi bi-geo-alt mt-3 ">6002 bathinda pb03</i></h3>
            <h3 class="mt-4"><i class="bi bi-telephone pt-3"></i>+91 9888117432</h3>
            <p class="mt-4">terms &condition | privacy</p>
            <h3 clas="mt-3"> <i class="bi bi-facebook px-2"></i><i class="bi bi-instagram px-2"></i>
            </h3>
          </div>
        </div>
      </div>
    </div> */}



    </div>
        </>
    )
}
