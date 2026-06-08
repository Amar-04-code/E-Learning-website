import { createContext, useContext, useEffect, useState } from "react";
import { DataContext } from "./Courses";
import { FaRegSadTear, FaSearch } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { IoIosArrowBack } from "react-icons/io";

function Enroll() {
  const navigate = useNavigate();
  const { enrolled = [] } = useContext(DataContext);
  const { Loggedname, setLoggedname } = useContext(DataContext);
  const { isloggedin } = useContext(DataContext);
  const { notification, setnotification } = useContext(DataContext);
  const{payvalue,setpayvalue}=useContext(DataContext);

  const [searchTerm, setSearchTerm] = useState("");
const totalValue = enrolled.reduce((total, course) => {
  const price =
    course.originalPrice - (course.originalPrice * course.discount) / 100;
  return total + price;
}, 0);
useEffect(() => {
  const value = Math.round(totalValue);
  setpayvalue(value);
}, [totalValue]);

  if (enrolled.length === 0) {
    return (
      <>
 
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-4 bg-gray-200">
          <h1 className="text-2xl font-bold">My Enrolled Courses</h1>
          <div className="flex items-center border rounded-lg overflow-hidden">
            <input
              type="text"
              placeholder="Search courses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 p-2 outline-none text-sm"
            />
            <button className="p-2">
              <FaSearch />
            </button>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center h-full text-gray-500 mt-40 text-2xl">
          <p className="">No courses enrolled yet.</p>
          <FaRegSadTear className="mt-4" size={60} />
        </div>
      </>
    );
  }

  return (
    <>
  
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-4 bg-gray-200 mb-4">
        <h1 className="text-2xl font-bold">My Enrolled Courses</h1>
        <div className="flex items-center border rounded-lg overflow-hidden">
          <input
            type="text"
            placeholder="Search courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 p-2 outline-none text-sm"
          />
          <button className="p-2">
            <FaSearch />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 m-5">
        {enrolled.map((d, index) => (
          <div
            key={index}
            className="p-4 border rounded shadow-lg cursor-pointer hover:shadow-xl transition"
           // onClick={() => navigate(`/course/${d.id}`)}
          >
            <img
              src={d.image}
              className="px-4 py-4 h-44 w-full object-cover rounded-lg"
              alt="img not available"
            />
            <h1 className="text-lg font-semibold">{d.name}</h1>
            <h2 className="text-sm text-gray-600">{d.description}</h2>
            <div className="mt-2 flex gap-6">
              {d.level == "Beginner" && (
                <span className="px-2 py-1 bg-green-500 text-white rounded">
                  Beginner
                </span>
              )}
              {d.level == "Intermediate" && (
                <span className="px-2 py-1 bg-yellow-400 text-white rounded">
                  Intermediate
                </span>
              )}
              {d.level == "Advanced" && (
                <span className="px-2 py-1 bg-red-600 text-white rounded">
                  Advance
                </span>
              )}
              <h2>Duration :{d.duration}</h2>
            </div>
            <div className="flex items-center gap-2 mt-2">
  <span className="text-gray-400 line-through">₹{d.originalPrice}</span>
  <span className="text-lg font-semibold text-black">₹{d.originalPrice - (d.originalPrice * d.discount) / 100}</span>
  {/*<span className="text-green-600 font-medium">{d.discount}% OFF</span>*/}
</div>
          </div>
          
        ))}
      </div>
      
      <div className="flex justify-between items-center bg-gray-200 p-4 m-5 rounded-lg shadow ">
        
  <h2 className="text-xl font-bold">
    Total: ₹{payvalue}
  </h2>
<h2 className="font-DM San text-sm">Complete your enrollment by proceeding to payment</h2>
  <button
  onClick={()=>{navigate('/Payment')}}
    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
   
  >
    Pay Now
  </button>
</div>
    </>
  );
}

export default Enroll;