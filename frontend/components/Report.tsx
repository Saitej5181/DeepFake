import React from "react";
import { Download } from "lucide-react";

export default function Report({ id }: { id: string }) {
  const downloadReport = () => {
    window.open(`http://localhost:3000/report/${id}`, '_blank');
  };

  return (
    <div style={{ marginTop: "1rem", display: "flex", justifyContent: "center" }}>
      <button 
        className="btn-primary" 
        onClick={downloadReport}
        style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
      >
        <Download size={18} />
        Download PDF Forensic Report
      </button>
    </div>
  );
}
