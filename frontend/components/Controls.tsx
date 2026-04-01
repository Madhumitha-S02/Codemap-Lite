"use client";

import { useState } from "react";
import { toPng } from "html-to-image";

export default function Controls({ code, setDiagramCode }: any) {
  const [language, setLanguage] = useState("python");
  const [diagram, setDiagram] = useState("flowchart");

  const [mermaidCode, setMermaidCode] = useState("");

  const handleGenerate = async () => {
    // ✅ FIX: use code instead of editorCode
    if (!code.trim()) {
      alert("Enter some code first!");
      return;
    }

    try {
      const response = await fetch("http://localhost:8000/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          code: code,
          language,
          diagram,
        }),
      });

      const data = await response.json();

      // ✅ FIX: send to parent
      setDiagramCode(data.diagram);

      // optional for download
      setMermaidCode(data.diagram);

      console.log("Generated Diagram:", data.diagram);
    } catch (error) {
      console.error("Error generating diagram:", error);
    }
  };

  const handleDownload = async () => {
    const node = document.getElementById("diagram-container");

    if (!node) {
      alert("No diagram to download!");
      return;
    }

    try {
      const dataUrl = await toPng(node, {
        backgroundColor: "#ffffff", // 🔥 FIX
      });

      const link = document.createElement("a");
      link.download = "diagram.png";
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  return (
    <div
      className="flex items-center px-6 py-4"
      style={{
        backgroundColor: "var(--bg)",
        color: "var(--text)", // 🔥 IMPORTANT
        border: "1px solid var(--border)",
      }}
    >
      <div className="flex gap-4">
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="px-3 py-2 rounded-md"
        >
          <option value="python" style={{ color: "black" }}>Python </option>
          <option value="java" style={{ color: "black" }}>Java</option>
          <option value="cpp" style={{ color: "black" }}>C++</option>
          <option value="c" style={{ color: "black" }}>C</option>
          <option value="javascript" style={{ color: "black" }}>JavaScript</option>
          <option value="typescript" style={{ color: "black" }}>TypeScript</option>
          <option value="go" style={{ color: "black" }}>Go</option>
        </select>

        <select
          value={diagram}
          onChange={(e) => setDiagram(e.target.value)}
          className="px-3 py-2 rounded-md"
        >
          <option value="flowchart" style={{ color: "black" }}>Flowchart</option>
          <option value="sequence" style={{ color: "black" }}>Sequence</option>
          <option value="class" style={{ color: "black" }}>Class</option>
          <option value="dfd" style={{ color: "black" }}>DFD</option>
          <option value="usecase" style={{ color: "black" }}>Use Case</option>
          <option value="block" style={{ color: "black" }}>Block</option>
        </select>
      </div>

      <div className="ml-auto flex gap-4">
        <button
          onClick={handleGenerate}
          className="btn-primary px-4 py-2 rounded-md"
        >
          Generate
        </button>

        <button
          onClick={handleDownload}
          className="btn-success px-4 py-2 rounded-md"
        >
          Download
        </button>
      </div>
    </div>
  );
}
