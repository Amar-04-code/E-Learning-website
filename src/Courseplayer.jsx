import { useParams } from "react-router-dom";
import { useContext, useState, useEffect } from "react";
import { DataContext } from "./Courses";
import { useNavigate } from "react-router-dom";
import { IoIosArrowBack } from "react-icons/io";
import axios from "axios";

function Courseplayer() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { enrolled, setenrolled } = useContext(DataContext);
  const { Loggedname, setLoggedname } = useContext(DataContext);

  const course = enrolled.find((c) => c.id == id);

  const totalLessons = 1;
  const [completedLessons, setCompletedLessons] = useState(0);
  const [notes, setNotes] = useState("");
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);
  const [rating, setRating] = useState(0);

  const percentage = Math.round((completedLessons / totalLessons) * 100);

  useEffect(() => {
    const savedNotes = localStorage.getItem(`notes-${id}`);
    if (savedNotes) setNotes(savedNotes);
  }, [id]);

  useEffect(() => {
    fetch(`http://localhost:3003/comments?courseId=${id}`)
      .then((res) => res.json())
      .then((data) => setComments(data))
      .catch((err) => console.error("Error fetching comments:", err));
  }, [id]);

  const handleVideoEnd = () => {
    setCompletedLessons(1);
  };

  const saveNotes = () => {
    localStorage.setItem(`notes-${id}`, notes);
    alert("Notes Saved!");
  };

  const addComment = () => {
    if (!comment.trim()) return;

    const newComment = {
      courseId: Number(id),
      user: Loggedname,
      text: comment,
    };

    axios
      .post("http://localhost:3003/comments", newComment)
      .then((response) => {
        setComments([...comments, response.data]);
        setComment("");
      })
      .catch((err) => console.error("Error posting comment:", err));
  };

  if (!course) {
    return <div className="p-5 text-xl">Course not found</div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 md:p-8 space-y-8 bg-white shadow-lg rounded-2xl">
 
      <div className="bg-gray-100 p-2 rounded-full w-max hover:bg-gray-200 transition cursor-pointer mb-4">
        <IoIosArrowBack size={28} onClick={() => navigate("/Enroll")} />
      </div>

 
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">{course.name}</h1>

      <div className="bg-black rounded-xl overflow-hidden">
        <video
          controls
          className="w-full h-56 sm:h-72 md:h-96"
          onEnded={handleVideoEnd}
        >
          <source src={course.videoUrl} type="video/mp4" />
        </video>
      </div>

      <div>
        <h2 className="font-semibold mb-2">Progress: {percentage}%</h2>
        <div className="w-full bg-gray-300 rounded-full h-4">
          <div
            className="bg-blue-600 h-4 rounded-full transition-all"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
      </div>

      <div>
        <h2 className="font-semibold mb-2">Rate this Course</h2>
        <div className="flex gap-2 text-xl sm:text-2xl cursor-pointer flex-wrap">
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              onClick={() => setRating(star)}
              className={star <= rating ? "text-yellow-400" : "text-gray-400"}
            >
              ★
            </span>
          ))}
        </div>
      </div>
      <div>
        <h2 className="font-semibold mb-2">Your Notes</h2>
        <textarea
          className="w-full border rounded p-3 h-28 sm:h-32 text-sm sm:text-base resize-none"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
        <button className="mt-2 bg-blue-600 text-white px-4 py-2 rounded w-full sm:w-auto" onClick={saveNotes}>
          Save Notes
        </button>
      </div>
      <div>
        <h2 className="font-semibold mb-2">Comments</h2>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="flex-1 border rounded p-2 text-sm sm:text-base"
            placeholder="Write a comment..."
          />
          <button
            onClick={addComment}
            className="bg-green-600 text-white px-4 py-2 rounded w-full sm:w-auto"
          >
            Post
          </button>
        </div>

        <div className="mt-4 space-y-2">
          {comments.map((c) => (
            <div key={c.id} className="p-3 bg-gray-100 rounded break-words">
              <strong>{c.user}:</strong> {c.text}
            </div>
          ))}
        </div>
      </div>

    
      {percentage === 100 && (
        <div>
          <button className="bg-green-600 text-white px-6 py-3 rounded-xl text-lg w-full sm:w-auto">
            Download Certificate
          </button>
        </div>
      )}
    </div>
  );
}

export default Courseplayer;