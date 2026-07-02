import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [quizId, setQuizId] = useState("");
  const navigate = useNavigate();

  const handleStartQuiz = () => {
    if (!quizId) {
      alert("Please enter a Quiz ID");
      return;
    }

    navigate(`/quiz/${quizId}`);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-5">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-xl p-10">

        <div className="text-center">
          <h1 className="text-5xl font-bold text-blue-600">
            Quiz Application
          </h1>

          <p className="text-gray-600 mt-4 text-lg">
            Create quizzes and test your knowledge in seconds.
          </p>
        </div>

        <div className="mt-12 space-y-5">

          <input
            type="number"
            placeholder="Enter Quiz ID"
            value={quizId}
            onChange={(e) => setQuizId(e.target.value)}
            className="w-full border rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={handleStartQuiz}
            className="w-full bg-blue-600 text-white py-4 rounded-xl hover:bg-blue-700 transition"
          >
            Start Quiz
          </button>

        </div>

        <div className="border-t mt-10 pt-8 text-center">

          <h2 className="text-2xl font-semibold mb-4">
            Want to create a new quiz?
          </h2>

          <button
            onClick={() => navigate("/create")}
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl"
          >
            Create Quiz
          </button>

        </div>

      </div>
    </div>
  );
};

export default Home;