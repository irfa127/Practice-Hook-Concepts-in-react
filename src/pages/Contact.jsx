
import React, { useContext } from "react";
import { UserContext } from "../context/UserContext";

const Contact = () => {
  const { setName } = useContext(UserContext);

  return (
    <div>
      <h2>Contact Page</h2>

      <input
        type="text"
        placeholder="Enter name"
        onChange={(e) => setName(e.target.value)}
      />
    </div>
  );
};

export default Contact;