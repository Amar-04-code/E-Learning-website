import { useContext } from "react";
import { DataContext } from "./Courses";
import { useNavigate } from "react-router-dom";
import { FaBookOpen } from "react-icons/fa";
import { IoIosArrowBack } from "react-icons/io";

function Mycoursespage() {
 const { mycourses } = useContext(DataContext);
  const navigate = useNavigate();

  return (
    <>
    
      <div className="bg-gray-200 p-4 flex items-center justify-between">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-semibold"
        >
          <IoIosArrowBack size={20} /> Back
        </button>

        <h1 className="text-2xl font-bold text-gray-800">My Courses</h1>

        <div></div>
      </div>

      <div className="p-6">

        {mycourses && mycourses.length > 0 ? (
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
  {mycourses.map((course, index) => (

    <div
      key={index}
      className="p-4 border rounded shadow-lg cursor-pointer hover:shadow-xl transition"
    >
      <img
        src={course.image}
        className="px-4 py-4 h-44 w-full object-cover rounded-lg"
        alt="img not available"
      />

      <h1 className="text-lg font-semibold">{course.name}</h1>
      <h2 className="text-sm text-gray-600">{course.description}</h2>

      <div className="mt-2 flex gap-6 items-center">

        {course.level === "Beginner" && (
          <span className="px-2 py-1 bg-green-500 text-white rounded">
            Beginner
          </span>
        )}

        {course.level === "Intermediate" && (
          <span className="px-2 py-1 bg-yellow-400 text-white rounded">
            Intermediate
          </span>
        )}

        {course.level === "Advanced" && (
          <span className="px-2 py-1 bg-red-600 text-white rounded">
            Advanced
          </span>
        )}

        <h2 className="text-sm text-gray-600">
          Duration : {course.duration}
        </h2>

      </div>

      <button
        onClick={() => navigate(`/course/${course.id}`)}
        className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Continue Learning
      </button>

    </div>

  ))}
</div>
          
          

        ) : (

          /* Empty State */
          <div className="flex flex-col items-center justify-center text-gray-500 mt-20">
            <FaBookOpen size={60} className="mb-4" />

            <h2 className="text-xl font-semibold">
              No Courses Enrolled Yet
            </h2>

            <p className="text-sm mt-2">
              Start learning by enrolling in a course.
            </p>

            <button
              onClick={() => navigate("/Courses")}
              className="mt-5 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
            >
              Browse Courses
            </button>

          </div>

        )}

      </div>
    </>
  );
}

export default Mycoursespage;