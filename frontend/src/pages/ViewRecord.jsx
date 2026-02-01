import { useState } from "react";
import API from "../api/api";

export default function ViewAcademicRecord() {
  const [recordId, setRecordId] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const fetchRecord = async () => {
    if (!recordId) return;

    setIsLoading(true);
    setError("");
    setData(null);

    try {
      const res = await API.get(`/academic/${recordId}`);
      setData(res.data.data);
    } catch (err) {
      setError("❌ ACCESS DENIED: Record not found or insufficient privileges");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mt-2">
      <h2>DATABASE QUERY</h2>

      <div className="flex-between" style={{ gap: '10px' }}>
        <input
          style={{ marginBottom: 0 }}
          placeholder="Enter Record UUID to decrypt..."
          value={recordId}
          onChange={(e) => setRecordId(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && fetchRecord()}
        />
        <button
          className="primary"
          onClick={fetchRecord}
          style={{ marginTop: 0, whiteSpace: 'nowrap' }}
          disabled={isLoading}
        >
          {isLoading ? "SEARCHING..." : "RETRIEVE"}
        </button>
      </div>

      {error && <div className="message error mt-2">{error}</div>}

      {data && (
        <div className="record-card mt-2" style={{ animation: 'fadeIn 0.3s' }}>
          <h4 style={{ color: 'var(--accent-secondary)' }}>RECORD DECRYPTED</h4>

          <div className="data-field">
            <span className="data-label">STUDENT ID:</span>
            <span className="data-value">{data.studentId}</span>
          </div>

          <div className="data-field">
            <span className="data-label">TIMESTAMP:</span>
            <span className="data-value">{new Date(data.createdAt).toLocaleString()}</span>
          </div>

          <div style={{ marginTop: '15px' }}>
            <span className="data-label" style={{ display: 'block', marginBottom: '5px' }}>PAYLOAD CONTENT:</span>
            <div style={{
              background: 'rgba(0,0,0,0.3)',
              padding: '10px',
              borderRadius: '4px',
              borderLeft: '2px solid var(--accent-primary)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.9rem',
              color: 'var(--text-main)'
            }}>
              {typeof data.academicData === 'object'
                ? JSON.stringify(data.academicData, null, 2)
                : data.academicData}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
