import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaCartArrowDown, FaSearch, FaRegSadTear } from "react-icons/fa";
import Enroll from "./Enroll";
import { IoIosArrowBack } from "react-icons/io";
import { CgProfile } from "react-icons/cg";
import { createContext } from "react";
import { useDispatch,useSelector } from "react-redux";
import { AddItem } from "../Store/EnrolledCourseSlice";
export const DataContext = createContext();

function Courses() {
  const navigate = useNavigate();
  const [coursesdata, setcoursesdata] = useState([]);
  const [searchdata, setsearchdata] = useState("");
  const { notification, setnotification } = useContext(DataContext);
  const { enrolled, setenrolled } = useContext(DataContext);
  const { Loggedname, setLoggedname } = useContext(DataContext);
  const { isloggedin } = useContext(DataContext);
  const [profilesidebar, setprofilesidebar] = useState(false);
  const { login, setlogin } = useContext(DataContext);
 const dispatch=useDispatch();
 const coursecart=useSelector((state)=>{return state.enrolled})
  useEffect(() => {
    axios
      .get("http://localhost:3000/Courses")
      .then((response) => setcoursesdata(response.data))
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  const searcheditem = coursesdata.filter((cour) =>
    cour.name.toLowerCase().includes(searchdata.toLowerCase())
  );
  function HandleAddCourse(d)
  {
    
    let checkcourse=coursecart.some((product)=> product.id===d.id)
    if(!checkcourse)
    {
      dispatch(AddItem(d));
    }
    else{
      alert("Already enrolled")
    }
  }
  function handleLogout(e) {

    localStorage.removeItem("enrolled");
    setlogin(false);
    setenrolled([]);
    setprofilesidebar(false);
    navigate("/");
  }
  return (
    <>
      <div className="bg-gray-300 p-3 flex flex-col sm:flex-row items-center sm:justify-between gap-2 sm:gap-4">
        <div className="text-2xl font-bold text-gray-800">EduTech</div>

        <div className="flex flex-col sm:flex-row items-center gap-2 w-full sm:w-auto">
          <input
            type="text"
            value={searchdata}
            placeholder="Search Courses"
            onChange={(e) => setsearchdata(e.target.value)}
            className="w-full sm:w-auto hover:border-gray-200 hover:ring-2 ring-blue-400 rounded-lg px-4 py-2"
          />
          <FaSearch size={20} className="ml-2 sm:ml-0" />
          <FaCartArrowDown
            size={20}
            className="ml-2 sm:ml-0 cursor-pointer"
            onClick={() => navigate("/Enroll")}
          />
          {isloggedin && (
            <div onClick={() => setprofilesidebar(true)}
              className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full shadow-sm hover:shadow-md transition duration-300 mt-2 sm:mt-0">
              <div className="w-8 h-8 bg-blue-600 text-white flex items-center justify-center rounded-full text-sm font-bold">
                {Loggedname?.charAt(0).toUpperCase()}
              </div>
            </div>

          )}
        </div>
      </div>
      {profilesidebar && (
        <div className="fixed top-0 right-0 w-72 h-full bg-white shadow-lg p-5 z-50 transition-transform">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Profile</h2>
            <button
              onClick={() => setprofilesidebar(false)}
              className="text-gray-600 text-xl cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="flex items-center gap-3 mb-4 cursor-pointer">
            <div className="w-10 h-10 bg-blue-600 text-white flex items-center justify-center rounded-full font-bold">
              {Loggedname?.charAt(0).toUpperCase()}
            </div>
            <p className="font-medium">{Loggedname}</p>
          </div>

          <hr className="my-3" />

          <div className="flex flex-col gap-4 text-sm font-medium text-gray-700">
            <button
              onClick={() => navigate("/Profile")}
              className="text-left px-3 py-2 rounded-md hover:bg-gray-100 hover:text-blue-600 transition"
            >
              My Profile
            </button>

            <button onClick={() => navigate("/Mycoursespage")} className="text-left px-3 py-2 rounded-md hover:bg-gray-100 hover:text-blue-600 transition">
              My Courses
            </button>

            <button onClick={() => navigate("/Paymentsubscriptions")} className="text-left px-3 py-2 rounded-md hover:bg-gray-100 hover:text-blue-600 transition">
              Payment Subscriptions
            </button>

            <button
              onClick={() => navigate("/Offercoupons")}
              className="text-left px-3 py-2 rounded-md hover:bg-gray-100 hover:text-blue-600 transition"
            >
              Redeem Code
            </button>

            <button
              onClick={() => navigate("/Referandearn")}
              className="text-left px-3 py-2 rounded-md hover:bg-gray-100 hover:text-blue-600 transition"
            >
              Refer and Earn
            </button>



            <button
              onClick={handleLogout}
              className="text-left px-3 py-2 rounded-md text-red-500 hover:bg-red-50 font-semibold transition"
            >
              Logout
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 m-3">
        {searcheditem.length === 0 ? (
          <div className="flex flex-col items-center justify-center col-span-3 text-center text-gray-500 font-semibold text-2xl p-10">
            <button
              onClick={() => navigate("/")}
              className="mb-4 flex items-center gap-2 text-blue-500 hover:text-blue-700 font-bold"
            >
              <IoIosArrowBack size={24} /> Back
            </button>

            <div className="flex items-center gap-2 justify-center">
              No courses available.
              <FaRegSadTear size={40} />
            </div>
          </div>
        ) : (
          searcheditem.map((d, index) => (

            <div
              key={index}
              className="p-4 border-1 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 m-2"
            >

              <img
                src={d.image}
                className="px-4 py-4 h-48 sm:h-56 w-full object-cover rounded-lg"
                alt="img not available"
              />
              <h1 className="text-lg font-semibold">{d.name}</h1>
              <h2 className="text-sm text-gray-600">{d.description}</h2>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-gray-400 line-through">₹{d.originalPrice}</span>
                <span className="text-lg font-semibold text-black">
                  ₹{Number(d.originalPrice) - (Number(d.originalPrice) * Number(d.discount)) / 100}
                </span>
                <span className="text-green-600 font-medium">{d.discount}% OFF</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-2 sm:gap-6 items-center">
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
                <h2 className="ml-auto">Duration :{d.duration}</h2>
                {enrolled.some((item) => item.id === d.id) ? (
                  <button className="px-2 py-1 bg-orange-400 text-white rounded w-full sm:w-auto mt-2 sm:mt-0">
                    Enrolled
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setenrolled((prev) => {
                        if (prev.some((item) => item.id === d.id)) return prev;
                        return [...prev, d];

                      });

                      setnotification((prev) => [
                        ...prev,
                        `${d.name} successfully added to cart`,
                      ]);
                      HandleAddCourse(d);
                    }}
                    className="px-2 py-1 bg-blue-600 text-white rounded w-full sm:w-auto mt-2 sm:mt-0"
                  >
                    Enroll Now
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default Courses;