import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import Signup from "./Signup";
import { IoIosArrowBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { DataContext } from "./Courses";
import { useContext, useEffect } from "react";
import { useState } from "react";
import axios from "axios";
function Login()
{
    const API="http://localhost:3002/LoginData";
   

    
    const {login,setlogin}=useContext(DataContext);
    const{Loggedname,setLoggedname}=useContext(DataContext);
    const navigate=useNavigate();
    const [username,setusername]=useState("");
    const [userpassword,setuserpassword]=useState("");
    const[databasedata,setdatabasedata]=useState([]);
    const[loginstatus,setloginstatus]=useState(null)
    useEffect(()=>
    {
        axios.get("http://localhost:3001/SignupData")
        .then(res=>setdatabasedata(res.data))
        .catch(err=>console.log(err.message))
    },[])

    function Handlelogin(e)
    {
        e.preventDefault();
        const finduser=databasedata.find((item)=> (item.username===username || item.emailid===username)&& item.password===userpassword
    )
        
        if(finduser)
        {
setlogin(true);
 setloginstatus("success");
setTimeout(() => {
   
   navigate("/");  
}, 1000);
}
else{
    setloginstatus("error");
}

    }
    return(
        <>
         <IoIosArrowBack size={40} onClick={()=>navigate('/')}/>  
        <div className="flex justify-center items-center h-screen">
            <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-md">
                 {loginstatus === "success" && (
    <div className="mb-4 p-4 bg-green-500 text-white rounded-lg shadow-lg flex items-center gap-3">
      <div className="bg-white rounded-full p-2">
        <svg
          className="w-6 h-6 text-green-500"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 13l4 4L19 7"
          />
        </svg>
      </div>
      <span className="font-bold text-lg">
        Login Successful!
      </span>
    </div>
  )}

  {loginstatus === "error" && (
    <div className="mb-4 p-4 bg-red-500 text-white rounded-lg shadow-lg text-center">
      Invalid Username or Password
    </div>
  )}
                <h2 className="text-2xl font-bold mb-6 text-center">Login to Your Account</h2>
                <form onSubmit={Handlelogin}>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2">Username</label>
                        <input className="hover:ring border  rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="username" type="text" placeholder="Enter your username" value={username} onChange={(e)=>{setusername(e.target.value);setLoggedname(e.target.value)
                            
                        }} required />
                    </div>
                    <div className="mb-6">
                        <label className="block text-gray-700 text-sm font-bold mb-2">Password</label>
                        <input className="hover:ring  border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline" id="password" type="password" placeholder="Enter your password" value={userpassword} onChange={(e)=>{setuserpassword(e.target.value)}} required />
                    </div>
                    <div className="flex items-center justify-between">
                        <button  className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"  type="submit">Login</button>
                        <a className="inline-block align-baseline font-bold text-sm text-blue-500 hover:text-blue-800" >Forgot Password?</a>
                    </div>
                </form>
                <div
    className="mt-4 text-center">
    <span className="text-gray-600">Don't have an account?</span>
    <button onClick={()=>{navigate('/Signup')}} className="text-blue-500 hover:text-blue-800 font-bold" href="#"> Sign Up</button>
    <div className="flex gap-2 justify-center mt-4">
        
  <FcGoogle />
  <FaGithub />
  <FaTwitter />
  <FaFacebook />
        </div>
    </div>
   
            </div>
        </div>
        </>
    )
}
export default Login