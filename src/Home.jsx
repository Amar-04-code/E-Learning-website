import { RiBookShelfLine } from "react-icons/ri";
import { IoAccessibilitySharp } from "react-icons/io5";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CgProfile } from "react-icons/cg";
import { DataContext } from "./Courses";
import { IoMdNotificationsOutline } from "react-icons/io";

function Home() {

  const { isloggedin } = useContext(DataContext)
  const navigate = useNavigate();
  const { notification, setnotification } = useContext(DataContext)
  const { Loggedname, setLoggedname } = useContext(DataContext);
  const [loading, setloading] = useState(sessionStorage.getItem("HomeLoaded") === null);
  const [homedata, sethomedata] = useState([]);
  const { enrolled, setenrolled } = useContext(DataContext);
  const { showNotifications, setShowNotifications } = useContext(DataContext);
  const [hasUnread, setHasUnread] = useState(false);
  const { login, setlogin } = useContext(DataContext)
  const [profilesidebar, setprofilesidebar] = useState(false);
  useEffect(() => {
    if (notification.length > 0) {
      setHasUnread(true);
    }
  }, [notification]);
  useEffect(() => {
    const isloaded = sessionStorage.getItem("homeLoaded");

    fetch("http://localhost:3002/homepage")
      .then((response) => response.json())
      .then((data) => {
        sethomedata(data);

        if (isloaded === null) {
          setTimeout(() => {
            setloading(false);
            sessionStorage.setItem("homeLoaded", "true");
          }, 2500);
        } else {
          setloading(false);
        }
      })
      .catch((error) => console.error("Error fetching data:", error));
      setloading(false);
  }, []);
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <img
          src="src/assets/GIF.gif
          "
          alt="Loading..."
          className="w-85 h-85 "
        />

      </div>

    );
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

      <div className="flex justify-between items-center px-10 p-4 w-full font-DM San bg-gray-200 ">
        <div className="text-2xl font-bold text-gray-800">EduTech</div>
        <div className=" flex  gap-10  justify-center ">
          <Link className="text-10 text-gray-700 hover:text-blue-500" to="/">Home</Link>
          <Link className="text-gray-700 hover:text-blue-500" to="/Courses">Courses</Link>
          <Link className="text-gray-700 hover:text-blue-500" to="/about">About</Link>
          <Link className="text-gray-700 hover:text-blue-500" to="/blog">Blog</Link>
        </div>
        <div className="flex gap-4 justify-end ">
          {!isloggedin && <button onClick={() => { navigate('/login') }} className="bg-blue-500 text-white  px-4 py-2 rounded-xl ">Login</button>}
          {!isloggedin && <button onClick={() => { navigate('/signup') }} className="bg-green-500 text-white px-4 py-2 rounded-xl">Sign Up</button>}
          {isloggedin && (
            <div
              className="relative cursor-pointer"
              onClick={() => {
                setShowNotifications(true);
                setHasUnread(false);
              }}
            >
              <IoMdNotificationsOutline size={35} />

              {notification.length > 0 && hasUnread && (
                <span className="absolute -top-1 -right-1 
                       bg-red-600 text-white text-xs 
                       w-6 h-6 flex items-center 
                       justify-center rounded-full">
                  {notification.length}
                </span>
              )}
            </div>
          )}
          {isloggedin && (
            <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full shadow-sm hover:shadow-md transition duration-300">
              <div className="w-8 h-8 bg-blue-600 text-white flex items-center justify-center rounded-full text-sm font-bold">
                {Loggedname?.charAt(0).toUpperCase()}
              </div>
              <span onClick={() => setprofilesidebar(true)} className="text-gray-800 font-medium text-sm cursor-pointer hover:text-blue-600 transition">
                {Loggedname}
              </span >
            </div>
          )}
        </div>
        {showNotifications && (
          <div
            className="fixed inset-0 z-40"
            onClick={() => setShowNotifications(false)}
          ></div>
        )}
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

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-blue-600 text-white flex items-center justify-center rounded-full font-bold">
                {Loggedname?.charAt(0).toUpperCase()}
              </div>
              <p className="font-medium">{Loggedname}</p>
            </div>

            <hr className="my-3" />

            <div className="flex flex-col gap-4 text-sm font-medium text-gray-700">

              <button onClick={() => navigate('/Profile')} className="text-left px-3 py-2 rounded-md hover:bg-gray-100 hover:text-blue-600 transition">
                My Profile
              </button>
              <button  onClick={() => navigate('/Mycoursespage')} className="text-left px-3 py-2 rounded-md hover:bg-gray-100 hover:text-blue-600 transition">
                My Courses
              </button>
<button onClick={() => navigate('/Paymentsubscriptions')} className="text-left px-3 py-2 rounded-md hover:bg-gray-100 hover:text-blue-600 transition">
                Payment Subscriptions
              </button>
              <button onClick={() => navigate('/Offercoupons')} className="text-left px-3 py-2 rounded-md hover:bg-gray-100 hover:text-blue-600 transition">
                Redeem Code
              </button>
              <button onClick={() => navigate('/Referandearn')} className="text-left px-3 py-2 rounded-md hover:bg-gray-100 hover:text-blue-600 transition">
                Refer and Earn
              </button>

              

              <button onClick={handleLogout} className="text-left px-3 py-2 rounded-md text-red-500 hover:bg-red-50 font-semibold transition">
                Logout
              </button>

            </div>

          </div>
        )}
        <div
          className={`fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-50 
  transform transition-transform duration-300
  ${showNotifications ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="p-5 border-b flex justify-between items-center">
            <h2 className="text-lg font-semibold">Notifications</h2>

            <div className="flex items-center gap-4">
              {notification.length > 0 && (
                <button
                  onClick={() => setnotification([])}
                  className="text-sm text-blue-500 hover:underline"
                >
                  Clear All
                </button>
              )}

              <button
                onClick={() => setShowNotifications(false)}
                className="text-gray-500 hover:text-red-500 text-lg"
              >
                ✕
              </button>
            </div>
          </div>

          <div className="p-4 space-y-4">
            {notification.length > 0 ? (
              notification.map((note, index) => (
                <div
                  key={index}
                  className="bg-gray-100 p-3 rounded-lg shadow text-sm"
                >
                  🎉 {note}
                </div>
              ))
            ) : (
              <p className="text-gray-500">No new notifications</p>
            )}
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center justify-center mt-19 gap-6">
        <h1 className="text-4xl font-bold text-gray-800">Unlock Your Potential with EduTech</h1>
        <p className="text-lg text-gray-600">Discover a world of knowledge at your fingertips. Join us today and start learning!</p>
        {isloggedin ? (

          <p className=" flex flex-col text-lg text-blue-600  font-medium items-center gap-1">
            <span> Welcome back, {Loggedname}! </span>
            <span>Check out the latest courses below.</span>
          </p>
        ) : (

          <Link
            to="./Login"
            className="bg-blue-500 text-white px-6 py-3 rounded-xl text-lg transition-opacity duration-300"
          >
            Get Started
          </Link>)}

      </div>
      {/* {isloggedin && enrolled && enrolled.length > 0 && (
  <div className="w-full px-4 sm:px-10 mt-10">
    <h2 className="text-2xl font-bold mb-4">Continue Learning</h2>
    <div className="flex overflow-x-auto gap-4 pb-4">
      {enrolled.map((course, index) => (
        <div
          key={index}
          className="min-w-[250px] bg-white border rounded-xl shadow p-4 flex-shrink-0 hover:shadow-2xl transition"
          onClick={() => navigate(`/course/${course.id}`)}
        >
          <img
            src={course.image}
            alt={course.name}
            className="h-32 w-full object-cover rounded mb-2"
          />
          <h3 className="font-semibold">{course.name}</h3>
          <p className="text-gray-600 text-sm">{course.level}</p>
        </div>
      ))}
    </div>
  </div>
)}*/}
      <div className="grid grid-cols-3 gap-4 mt-7  mt-3 rounded-2xl p-6 justify-center   items-center">
        {homedata.map((item, index) => (
          <div key={index} className="text-sm    border-2 rounded border-gray-300 shadow-lg p-4 m-4 hover:shadow-2xl transition-shadow duration-300 ">
            <div className="flex flex-row">
              {item.icon === "RiBookShelfLine" ? <RiBookShelfLine size={40} /> : <IoAccessibilitySharp size={40} />}
              <h2 className="font-bold ml-10">{item.title}</h2>
            </div>
            <p className="font-sans mt-2">{item.description}</p>
          </div>
        ))}
      </div>
      <footer className="bg-gray-200 py-4  text-center text-gray-900">
        <p className="text-sm">&copy;  <span className="mr-2"> EduTech.in</span>All rights reserved.</p>
        <div className="flex justify-center gap-4 mt-2">
          <a href="#" className="hover:text-gray-800 text-sm">Privacy</a>
          <a href="#" className="hover:text-gray-800 text-sm">Terms</a>
          <a href="#" className="hover:text-gray-800 text-sm">Contact</a>
        </div>
      </footer>

    </>
  )
}
export default Home