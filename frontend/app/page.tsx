"use client";

import { useState, useEffect } from "react";

import CodeEditor from "@/components/CodeEditor";
import DiagramViewer from "@/components/DiagramViewer";
import Controls from "@/components/Controls";
import Navbar from "@/components/Navbar";

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  
   const [code, setCode] = useState("");

  const [diagramCode, setDiagramCode] = useState("");

  if (loading) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#1e3a8a] to-[#2563eb] text-white">
        <h1 className="text-5xl font-bold mb-4 tracking-wide">CodeMap Lite</h1>
        <p className="text-lg text-blue-100 mb-6">
          Turn Code into Visual Diagrams Instantly
        </p>
        <p className="text-sm text-blue-200 animate-pulse">
          Loading your workspace...
        </p>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col">
      <Navbar />

      {/* ✅ FIXED PROP NAME */}
      <Controls code={code} setDiagramCode={setDiagramCode} />

      <div className="flex flex-1 overflow-hidden">
        <div className="w-1/2 border-r border-[#334155]">
          <CodeEditor code={code} setCode={setCode} />
        </div>

        <div className="w-1/2">
          <DiagramViewer code={diagramCode} />
        </div>
      </div>
    </div>
  );
}