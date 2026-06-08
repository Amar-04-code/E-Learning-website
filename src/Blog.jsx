import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaInstagram, FaTwitter } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { IoIosArrowBack } from "react-icons/io";
import { DataContext } from "./Courses";
import { useContext } from "react";

function Blog() {
    const navigate = useNavigate();
    const { isloggedin } = useContext(DataContext);
    const { Loggedname, setLoggedname } = useContext(DataContext);

    return (
        <>
        
            <div className="flex items-center justify-between bg-gray-100 p-3 sm:px-6">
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

         
            <div className="min-h-screen px-4 py-8 sm:px-8">
                <div className="max-w-6xl mx-auto">

                    <h1 className="text-2xl sm:text-4xl font-bold text-center mb-8 sm:mb-10">
                        Our Blog
                    </h1>

                    <div className="flex flex-wrap gap-6 sm:gap-8 justify-center">

                        <div className="bg-white shadow-lg rounded-xl p-6 w-full sm:w-[45%] lg:w-[30%] hover:shadow-2xl transition-shadow duration-300">
                            <h2 className="text-xl font-semibold mb-3">Technical Tutorials</h2>
                            <p className="text-gray-600 text-sm sm:text-base">
                                Step-by-step programming guides, web development tutorials, and real-world coding examples.
                            </p>
                        </div>

                        <div className="bg-white shadow-lg rounded-xl p-6 w-full sm:w-[45%] lg:w-[30%] hover:shadow-2xl transition-shadow duration-300">
                            <h2 className="text-xl font-semibold mb-3">Placement Preparation</h2>
                            <p className="text-gray-600 text-sm sm:text-base">
                                Interview tips, aptitude tricks, resume guidance, and important technical questions.
                            </p>
                        </div>

                        <div className="bg-white shadow-lg rounded-xl p-6 w-full sm:w-[45%] lg:w-[30%] hover:shadow-2xl transition-shadow duration-300">
                            <h2 className="text-xl font-semibold mb-3">Career Roadmaps</h2>
                            <p className="text-gray-600 text-sm sm:text-base">
                                Structured learning paths for Full Stack, Cloud Computing, Data Science, and more.
                            </p>
                        </div>

                    </div>
                </div>

                <div className="max-w-4xl mx-auto mt-12 sm:mt-20 bg-white shadow-lg rounded-xl p-6 sm:p-8">

                    <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center">
                        Contact Us
                    </h2>

                    <div className="space-y-4 text-gray-700 text-sm sm:text-base">

                        <div className="flex items-center gap-3">
                            <FaEnvelope className="text-blue-600" />
                            <span>support@yourplatform.com</span>
                        </div>

                        <div className="flex items-center gap-3">
                            <FaPhone className="text-blue-600" />
                            <span>+91 98765 43210</span>
                        </div>

                        <div className="flex items-center gap-3">
                            <FaMapMarkerAlt className="text-blue-600" />
                            <span>Coimbatore, Tamil Nadu, India</span>
                        </div>

                        <div className="flex gap-6 pt-4 text-blue-600 text-xl">
                            <FaLinkedin className="cursor-pointer hover:scale-110 transition-transform duration-300" />
                            <FaInstagram className="cursor-pointer hover:scale-110 transition-transform duration-300" />
                            <FaTwitter className="cursor-pointer hover:scale-110 transition-transform duration-300" />
                        </div>

                    </div>
                </div>
            </div>
        </>
    );
}

export default Blog;