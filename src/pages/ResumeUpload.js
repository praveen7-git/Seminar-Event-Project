import { useState } from "react";
import axios from "axios";

function ResumeUpload() {
  const [text, setText] = useState("");

  const handleSubmit = async () => {
    const res = await axios.post("http://localhost:8080/api/process", {
      resumeText: text
    });

    alert(res.data.result); // Selected / Rejected
  };

  return (
    <div>
      <h2>Upload Resume / Enter Details</h2>

      <textarea
        placeholder="Paste resume text here..."
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default ResumeUpload;