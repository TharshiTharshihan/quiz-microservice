
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const TakeQuiz = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [responses, setResponses] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:8080/api/quiz/get/${id}`)
      .then((res) => res.json())
      .then((data) => setQuestions(data))
      .catch(console.error);
  }, [id]);

  const selectAnswer = (questionId, answer) => {
    const updated = responses.filter((r) => r.id !== questionId);

    updated.push({
      id: questionId,
      response: answer,
    });

    setResponses(updated);
  };

  const submitQuiz = async () => {
    const response = await fetch(
      `http://localhost:8080/api/quiz/submit/${id}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(responses),
      }
    );

    const score = await response.json();

    navigate("/result", {
      state: {
        score,
        total: questions.length,
      },
    });
  };

  if (questions.length === 0) {
    return (
      <div className="min-h-screen flex justify-center items-center text-2xl">
        Loading Questions...
      </div>
    );
  }

  const q = questions[current];

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-5">

      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-8">

        <h2 className="text-xl font-bold mb-6">
          Question {current + 1} of {questions.length}
        </h2>

        <h3 className="text-2xl font-semibold mb-8">
          {q.question}
        </h3>

        <div className="space-y-4">

          {[q.option1, q.option2, q.option3].map((option) => (

            <label
              key={option}
              className="flex items-center border rounded-lg p-4 cursor-pointer hover:bg-blue-50"
            >
              <input
                type="radio"
                name={q.id}
                onChange={() => selectAnswer(q.id, option)}
                className="mr-4"
              />

              {option}

            </label>

          ))}

        </div>

        <div className="flex justify-between mt-10">

          <button
            disabled={current === 0}
            onClick={() => setCurrent(current - 1)}
            className="bg-gray-600 text-white px-6 py-2 rounded disabled:bg-gray-300"
          >
            Previous
          </button>

          {current === questions.length - 1 ? (
            <button
              onClick={submitQuiz}
              className="bg-green-600 text-white px-6 py-2 rounded"
            >
              Submit Quiz
            </button>
          ) : (
            <button
              onClick={() => setCurrent(current + 1)}
              className="bg-blue-600 text-white px-6 py-2 rounded"
            >
              Next
            </button>
          )}

        </div>

      </div>
    </div>
  );
};

export default TakeQuiz;
