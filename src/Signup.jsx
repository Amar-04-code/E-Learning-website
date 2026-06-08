import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { useEffect, useState } from "react";
import { IoIosArrowBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { DataContext } from "./Courses";
import { useContext } from "react";
import axios from "axios";
function Signup() {
    const navigate = useNavigate();
    const{Signup,setsignup}=useContext(DataContext);
    const [password1, setpassword1] = useState("");
    const [password2, setpassword2] = useState("");
    const[username,setusername]=useState("")
    const{emailid,setemailid}=useContext(DataContext);
    const[validation,setvalidation]=useState([])
    const{Loggedname,setLoggedname}=useContext(DataContext);
  
    const API="http://localhost:3001/SignupData"
    useEffect(() => {
           axios.get("http://localhost:3001/SignupData")
               .then((res) => setvalidation(res.data));
       },[])
      
const sameid = validation.some(
  item => item.emailid === emailid
);
const samename = validation.some(
  item => item.username === username
);
   function HandleSignup(e)
   {
       
 e.preventDefault();
 if(samename  || sameid) return;
    if (!username || !emailid || !password1 || !password2) { alert("Please fill all fields"); return; }
  axios.post(API,{username:username,emailid:emailid, password:password1, conformPassword:password2})
  .then((res) => {setsignup(true); navigate("/") }) .catch((err) => { console.log(err); alert("Signup Failed"); });
  setusername("");
  setpassword1("");
  setpassword2("");
  setemailid("");
   }


    return (

        <>
            <IoIosArrowBack size={40} onClick={() => navigate('/')} />
            <div className="flex justify-center items-center h-screen">
                <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-md hover:shadow-2xl transition-shadow duration-300">
                    <h2 className="text-2xl font-bold mb-6 text-center"> Create Your Account</h2>
                    <form onSubmit={HandleSignup}>
                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm font-bold mb-2">Username</label>
                            <input className="hover:ring border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="username" type="text" placeholder="Enter your username"value={username} onChange={(e)=>{setusername(e.target.value); setLoggedname(e.target.value)}} required />
                            {samename
                                ? <p className="text-red-600">Username Already Taken!</p>
                                : null
                            }
                        </div>
                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm font-bold mb-2">Email Id</label>
                            <input className="hover:ring border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="emailid" type="email" placeholder="Enter your username" value={emailid} onChange={(e) => { setemailid(e.target.value) }} required />
                            {sameid
                                ? <p className="text-red-600">Email already registered!</p>
                                : null
                            }
                            
                        </div>
                        <div className="mb-6">
                            <label className="block text-gray-700 text-sm font-bold mb-2">Password</label>
                            <input className="hover:ring  border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline" id="password" value={password1} onChange={(e) => { setpassword1(e.target.value) }} type="password" placeholder="Enter your password" required />
                        </div>
                        <div className="mb-6">
                            <label className="block text-gray-700 text-sm font-bold mb-2"> Conform Password</label>
                            <input value={password2} onChange={(e) => { setpassword2(e.target.value) }} className="hover:ring  border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline" id="password" type="password" placeholder="Enter your password" required/>
                        </div>
                        {password2 ? (password1 === password2) ? (<p className="text-green-600"> Inputs match!</p>) : (<p className="text-red-600"> Inputs doesn't match!</p>) : null}
                        <div className="flex justify-center mt-4">
                            <button  className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline" type="submit">Sign Up</button>
{/* onClick={()=>{setsignup(true);navigate("/"); HandleSignup()}} */}
                        </div>

                    </form>
                    <div
                        className="mt-4 text-center">

                        <span className="text-blue-500 hover:text-blue-800 font-bold" href="#"> Sign Up with </span>
                        <div className="flex gap-4 justify-center mt-4">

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
export default Signup