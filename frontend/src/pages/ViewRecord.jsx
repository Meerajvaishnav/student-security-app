import { useState } from "react";
import API from "../api/api";

export default function ViewAcademicRecord() {
  const [recordId, setRecordId] = useState("");
  const [data, setData] = useState(null);

  const fetchRecord = async () => {
    try {
      const res = await API.get(`/academic/${recordId}`);
      setData(res.data.data);
    } catch (err) {
      alert("❌ Access denied / Academic Record not found");
    }
  };

  return (
    <div>
      <h2>View Academic Record</h2>

      <input
        placeholder="Academic Record ID"
        value={recordId}
        onChange={(e) => setRecordId(e.target.value)}
      />

      <button onClick={fetchRecord}>Fetch Academic Record</button>

      {data && (
        <pre style={{ background: "#f4f4f4", padding: "10px" }}>
          {JSON.stringify(data, null, 2)}
        </pre>
      )}
    </div>
  );
}
