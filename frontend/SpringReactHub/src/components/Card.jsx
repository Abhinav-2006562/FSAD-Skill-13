import React from "react";

function Card({ message }) {
  return (
    <div className="card">
      <h2>Backend Response</h2>
      <p>{message}</p>
    </div>
  );
}

export default Card;