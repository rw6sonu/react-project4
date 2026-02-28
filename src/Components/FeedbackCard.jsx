import React from "react";

function FeedbackCard({ data }) {

  return (
    <div className="text-center mt-5 mb-5" style={{
      border: "1px solid black",
      margin: "20px auto",
      padding: "10px",
      width:"50%",
      textTransform:"Capitalize",    
    }}>

      <h4 >{data.name}</h4>

      <p>Email: {data.email}</p>

      <p>Category: {data.category}</p>

      <p>Priority: {data.priority}</p>

      <p>Description: {data.description}</p>

      {data.screenshot && (
        <img src={data.screenshot} width="200" alt="screenshot" />
      )}

      <p>Time: {data.time}</p>

    </div>
  );
}

export default FeedbackCard;