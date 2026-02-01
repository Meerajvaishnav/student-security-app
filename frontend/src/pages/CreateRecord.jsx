import { useState } from "react";
import API from "../api/api";

export default function CreateAcademicRecord() {
  const [studentId, setStudentId] = useState("");
  const [academicData, setAcademicData] = useState("");
  const [msg, setMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!studentId || !academicData) {
      setMsg("❌ Error: Missing required fields");
      return;
    }

    setIsLoading(true);
    try {
      await API.post("/academic/create", {
        studentId,
        academicData: {
          notes: academicData   // can later be marks, grade, attendance, etc.
        }
      });

      setMsg("✅ Record successfully encrypted and stored");
      setStudentId("");
      setAcademicData("");
    } catch (err) {
      setMsg("❌ System Error: Failed to create record");
      console.error(err.response?.data || err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="record-card">
      <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>
        NEW ACADEMIC ENTRY
      </h3>

      <div className="form-group">
        <label>TARGET STUDENT ID</label>
        <input
          placeholder="Enter Student UUID..."
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>ACADEMIC DATA PAYLOAD</label>
        <textarea
          placeholder="Enter grades, remarks, or sensitive data..."
          value={academicData}
          onChange={(e) => setAcademicData(e.target.value)}
        />
      </div>

      <button className="primary" onClick={submit} disabled={isLoading}>
        {isLoading ? "ENCRYPTING..." : "COMMIT RECORD"}
      </button>

      {msg && (
        <div className={`message mt-2 ${msg.includes("❌") ? "error" : "success"}`}>
          {msg}
        </div>
      )}
    </div>
  );
}
