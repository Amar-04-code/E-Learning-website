import { BiAt } from "react-icons/bi";
import { FaHome } from "react-icons/fa";
import { Link } from "react-router-dom";
import Home from "./Home";
import Courses from "./Courses";
import Login from "./Login";
import { DataContext } from "./Courses";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { IoIosArrowBack } from "react-icons/io";

function About() {
  const navigate = useNavigate();
  const { isloggedin } = useContext(DataContext);
  const { Loggedname, setLoggedname } = useContext(DataContext);

  return (
    <>
     
      <div className="flex items-center justify-between p-3 sm:px-6 bg-gray-200">
        <IoIosArrowBack
          size={35}
          className="cursor-pointer"
          onClick={() => navigate('/')}
        />

        {isloggedin && (
          <div className="mr-2 sm:mr-5 flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full shadow-sm hover:shadow-md transition duration-300">
            <div className="w-8 h-8 bg-blue-600 text-white flex items-center justify-center rounded-full text-sm font-bold">
              {Loggedname?.charAt(0).toUpperCase()}
            </div>
            <span className="text-gray-800 font-medium text-sm hidden sm:block">
              {Loggedname}
            </span>
          </div>
        )}
      </div>

      <div className="px-4 py-8 sm:px-8 min-h-screen">
        <div className="flex flex-wrap gap-6 sm:gap-8 justify-center">

          <div className="bg-white shadow-lg rounded-xl p-6 w-full sm:w-[45%] lg:w-[40%] hover:shadow-2xl transition-shadow duration-300">
            <div className="flex items-center gap-3 mb-3">
              <BiAt size={35} className="text-blue-600" />
              <h2 className="font-bold text-lg sm:text-xl">
                Who We Are
              </h2>
            </div>
            <p className="text-gray-600 text-sm sm:text-base">
              We are a passionate team dedicated to building a modern,
              accessible, and practical learning platform that helps students
              grow their technical and professional skills.
            </p>
          </div>

     
          <div className="bg-white shadow-lg rounded-xl p-6 w-full sm:w-[45%] lg:w-[40%] hover:shadow-2xl transition-shadow duration-300">
            <h2 className="font-bold text-lg sm:text-xl mb-3">
              Our Mission
            </h2>
            <ul className="text-gray-600 space-y-2 text-sm sm:text-base">
              <li>Provide structured learning paths</li>
              <li>Deliver industry-relevant content</li>
              <li>Make technology education accessible</li>
              <li>Prepare students for placements</li>
            </ul>
          </div>

          <div className="bg-white shadow-lg rounded-xl p-6 w-full sm:w-[45%] lg:w-[40%] hover:shadow-2xl transition-shadow duration-300">
            <h2 className="font-bold text-lg sm:text-xl mb-3">
              What We Offer
            </h2>
            <ul className="text-gray-600 space-y-2 text-sm sm:text-base">
              <li>Beginner to advanced technical courses</li>
              <li>💻 Hands-on coding examples</li>
              <li>🎯 Career-focused learning paths</li>
              <li>📊 Structured modules for better understanding</li>
              <li>🔎 Easy search and filtering for courses</li>
              <li>
                Each course is carefully designed to ensure clarity, depth,
                and real-world relevance.
              </li>
            </ul>
          </div>

   
          <div className="bg-white shadow-lg rounded-xl p-6 w-full sm:w-[45%] lg:w-[40%] hover:shadow-2xl transition-shadow duration-300">
            <h2 className="font-bold text-lg sm:text-xl mb-3">
              Why Choose Us?
            </h2>
            <ul className="text-gray-600 space-y-2 text-sm sm:text-base">
              <li>Clean and user-friendly interface</li>
              <li>Well-structured course content</li>
              <li>Practical examples and real scenarios</li>
              <li>Focus on placement preparation</li>
              <li>Continuous improvement and updates</li>
              <li>
                We don’t just teach concepts — we prepare you for success
              </li>
            </ul>
          </div>

        </div>
      </div>
    </>
  );
}

export default About;