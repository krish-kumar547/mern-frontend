import { useContext,createContext,useState } from "react";
import {  useNavigate } from "react-router-dom";
const Authcontext = createContext();

const AuthProvider=({children})=>{
const[user,setuser]=useState(null);
const[token,settoken]=useState(localStorage.getItem("site")||"");
const navigate =useNavigate();
const loginAction=async(data)=>{
    try{
const response =await fetch("http://localhost:5000/login",{
    method:"post",
    headers:{
        "Content-type":"application/json",
    },
    body:JSON.stringify(data),

})
const res=await response.json();
if(res.data){
    setuser(res.data.user);
    settoken(res.token);
    localStorage.setItem("site",res.token);
    navigate("/dashboard");
    return;

}
throw new Error(res.message);
}
    catch (err){

        console.error(err);
        alert(err);
    }
};
 
const logOut=()=>{
    setuser(null);
    settoken("");
    localStorage.removeItem("site");
    navigate("/login");
}

    return(
        <Authcontext.Provider value={{token,user,loginAction,logOut}}>
            {children}
        </Authcontext.Provider>
    );

};
 
export default AuthProvider;

export const useAuth =()=>{

    return useContext(Authcontext);
    
};






