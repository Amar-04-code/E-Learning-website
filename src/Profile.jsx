import { FaUserCircle } from "react-icons/fa";
import { FiLogOut } from "react-icons/fi";
import { useContext, useState } from "react";
import { DataContext } from "./Courses";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();
  const { Loggedname, setLoggedname, emailid, setemailid } =
    useContext(DataContext);
  const { enrolled, setenrolled } = useContext(DataContext);
  const { login, setlogin } = useContext(DataContext);

  const [editName, setEditName] = useState(Loggedname || "");
  const [bio, setBio] = useState("");
  const [goals, setGoals] = useState("");
  const [avatar, setAvatar] = useState("😀");
  const [isEditing, setIsEditing] = useState(false);

  function handleLogout() {
    setLoggedname("");
    setemailid("");
    localStorage.removeItem("enrolled");
    setlogin(false);
    setenrolled([]);
    navigate("/");
  }

  function handleSave() {
    setLoggedname(editName);
    setIsEditing(false);
  }

  const avatarOptions = ["😀", "😎", "🚀", "🎯", "👩‍💻", "👨‍💻"];

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-4 py-8">
      <div className="bg-white w-full max-w-md sm:max-w-lg p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 text-center">

       
        <div className="flex flex-col items-center mb-4">
          <div className="text-5xl sm:text-6xl">{avatar}</div>

          {isEditing && (
            <div className="flex gap-2 mt-3 flex-wrap justify-center">
              {avatarOptions.map((item, index) => (
                <span
                  key={index}
                  onClick={() => setAvatar(item)}
                  className="cursor-pointer text-xl sm:text-2xl hover:scale-125 transition"
                >
                  {item}
                </span>
              ))}
            </div>
          )}
        </div>

        {isEditing ? (
          <input
            type="text"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            className="border p-2 rounded w-full text-center text-sm sm:text-base"
          />
        ) : (
          <h2 className="text-xl sm:text-2xl font-semibold text-gray-800">
            {Loggedname || "Username"}
          </h2>
        )}

        
        <p className="text-gray-500 mt-2 text-sm sm:text-base break-words">
          {emailid || "email@example.com"}
        </p>

        {isEditing ? (
          <textarea
            placeholder="Write your bio..."
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="border p-2 rounded w-full mt-4 text-sm sm:text-base"
          />
        ) : (
          <p className="text-gray-600 mt-4 text-sm sm:text-base">
            {bio || "Add your bio..."}
          </p>
        )}

       
        {isEditing ? (
          <input
            type="text"
            placeholder="Your learning goals..."
            value={goals}
            onChange={(e) => setGoals(e.target.value)}
            className="border p-2 rounded w-full mt-3 text-sm sm:text-base"
          />
        ) : (
          <p className="text-gray-600 mt-2 text-sm sm:text-base">
            {goals || "Set your goals..."}
          </p>
        )}

      
        <div className="flex flex-col sm:flex-row gap-3 mt-6">
          {isEditing ? (
            <button
              onClick={handleSave}
              className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-xl w-full text-sm sm:text-base"
            >
              Save
            </button>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-xl w-full text-sm sm:text-base"
            >
              Edit Profile
            </button>
          )}

          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-xl w-full text-sm sm:text-base"
          >
            <FiLogOut />
            Logout
          </button>
        </div>

      </div>
    </div>
  );
}

export default Profile;