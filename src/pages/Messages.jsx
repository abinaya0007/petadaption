import React from "react";

const Messages = () => {
  const messages = [
    { id: 1, from: "Alice", text: "I am interested in adopting Fluffy!" },
    { id: 2, from: "Bob", text: "Can I schedule a visit for Buddy?" },
  ];

  return (
    <div className="container">
      {messages.map((msg) => (
        <div key={msg.id} className="card">
          <h3>From: {msg.from}</h3>
          <p>{msg.text}</p>
          <button className="button">Reply</button>
        </div>
      ))}
    </div>
  );
};

export default Messages;
