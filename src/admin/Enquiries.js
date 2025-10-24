import { useEffect, useState } from "react"

export default function Enquiries() {

    const [items, setitems]=useState([]);
    useEffect(()=>{
        fetch(`${process.env.REACT_APP_API_URL}/api/enquiries`)
        .then(response=>response.json())
        .then(data=>setitems(data))
        .catch(error=>console.log(error))
    },[]);
     return(
        <>
        
        
        

        {/* <!-- Main --> */}
        <main class="py-6 bg-surface-secondary">
            <div class="container-fluid">
                {/* <!-- Card stats --> */}
                <div class="row g-6 mb-6">
                    
                <div class="card shadow border-0 mb-7">
                    <div class="card-header">
                        <h5 class="mb-0">Enquiries</h5>
                    </div>
                    <div class="table-responsive">
                        <table class="table table-hover table-nowrap table-bordered">
                            <thead class="thead-light">
                                <tr>
                                    <th scope="col">Srno</th>
                                    <th scope="col">Name</th>
                                    <th scope="col">Email</th>
                                    <th scope="col">Message</th>
                                   
                                </tr>
                            </thead>
                            <tbody>
{items.map((item, index)=>(
<tr>
    <td>{index+1}</td>
    <td>{item.name}</td>
    <td>{item.email}</td>
    <td>{item.message}</td>
</tr>

))}

                            </tbody>
                        </table>
                    </div>
                    <div class="card-footer border-0 py-5">
                        <span class="text-muted text-sm">Showing 10 items out of 250 results found</span>
                    </div>
                </div>
            </div>
            </div>
        </main>
    


 </>
     )
 }