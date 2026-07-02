
import { useState } from "react";

const CreateQuiz = () => {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [numQ, setNumQ] = useState("");

  const handleCreateQuiz = async (e) => {
    e.preventDefault();

    if (!title || !category || !numQ) {
      alert("Please fill all fields");
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:8080/api/quiz/create?category=${category}&numQ=${numQ}&title=${title}`,
        {
          method: "POST",
        }
      );

      const data = await response.text();

      alert(data);

      setTitle("");
      setCategory("");
      setNumQ("");
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-center px-5">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-lg">

        <h1 className="text-3xl font-bold text-center text-blue-600 mb-8">
          Create Quiz
        </h1>

        <form onSubmit={handleCreateQuiz} className="space-y-5">

          <div>
            <label className="block mb-2 font-medium">
              Quiz Title
            </label>

            <input
              type="text"
              placeholder="Java Basics"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Category
            </label>

            <input
              type="text"
              placeholder="Java"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Number of Questions
            </label>

            <input
              type="number"
              placeholder="5"
              value={numQ}
              onChange={(e) => setNumQ(e.target.value)}
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold"
          >
            Create Quiz
          </button>

        </form>
      </div>
    </div>
  );
};

export default CreateQuiz;

