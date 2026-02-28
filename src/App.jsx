import React, { useState } from "react";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackList from "./components/FeedbackList";

function App() {

  const [feedbacks, setFeedbacks] = useState([]);

  const addFeedback = (data) => {
    setFeedbacks([...feedbacks, data]);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1 className="text-center">Customer Feedback System</h1>

      <FeedbackForm onAdd={addFeedback} />

      <FeedbackList feedbacks={feedbacks} />

    </div>
  );
}

export default App;