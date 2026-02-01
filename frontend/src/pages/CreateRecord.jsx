import { useState } from "react";
import API from "../api/api";

export default function CreateAcademicRecord() {
  const [studentId, setStudentId] = useState("");
  const [academicData, setAcademicData] = useState("");
  const [msg, setMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/academic/create", {
        studentId,
        academicData: {
          notes: academicData   // can later be marks, grade, attendance, etc.
        }
      });

      setMsg("✅ Academic record created successfully");
      setStudentId("");
      setAcademicData("");
    } catch (err) {
      setMsg("❌ Failed to create academic record");
      console.error(err.response?.data || err.message);
    }
  };

  return (
    <div>
      <h2>Create Academic Record</h2>

      <input
        placeholder="Student ID"
        value={studentId}
        onChange={(e) => setStudentId(e.target.value)}
      />

      <textarea
        placeholder="Academic details (marks, grade, attendance, remarks...)"
        value={academicData}
        onChange={(e) => setAcademicData(e.target.value)}
      />

      <button className="b2" onClick={submit}>Create Academic Record</button>
      <p>{msg}</p>
    </div>
  );
}
