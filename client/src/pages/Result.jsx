
import { useLocation, useNavigate } from "react-router-dom";

const Result = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  if (!state) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        No Result Found
      </div>
    );
  }

  const percentage = Math.round((state.score / state.total) * 100);

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-center px-5">

      <div className="bg-white shadow-xl rounded-2xl p-10 text-center w-full max-w-lg">

        <h1 className="text-4xl font-bold text-blue-600 mb-8">
          Quiz Result
        </h1>

        <div className="text-7xl font-bold text-green-600">
          {state.score}
        </div>

        <div className="text-2xl mt-2">
          out of {state.total}
        </div>

        <div className="mt-8 text-3xl font-semibold">
          {percentage}%
        </div>

        <div className="mt-6 text-xl font-medium">
          {percentage >= 50 ? "🎉 Passed" : "❌ Failed"}
        </div>

        <button
          onClick={() => navigate("/")}
          className="mt-10 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg"
        >
          Back Home
        </button>

      </div>

    </div>
  );
};

export default Result;

