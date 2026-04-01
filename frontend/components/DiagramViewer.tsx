"use client";

import { useEffect, useRef } from "react";
import mermaid from "mermaid";


type Props = {
  code: string;
};

export default function DiagramViewer({ code }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!code || !containerRef.current) return;

    mermaid.initialize({ startOnLoad: false });

    // ✅ FIX: minimal cleaning (DO NOT break arrows)
    const cleanCode = code
      .replace(/```mermaid/g, "")
      .replace(/```/g, "")
      .trim();

    const renderDiagram = async () => {
      try {
        const { svg } = await mermaid.render(
          "diagram-" + Date.now(),
          cleanCode
        );

        containerRef.current!.innerHTML = svg;
      } catch (err) {
        console.error("Mermaid render error:", err);
        containerRef.current!.innerHTML = "<p>Invalid diagram</p>";
      }
    };

    renderDiagram();
  }, [code]);

  return (
    <div className="h-full flex items-center justify-center">
      <div className="rounded-lg p-6 shadow-md min-w-[400px] min-h-[200px]">
        {code ? (
          <div ref={containerRef}  id="diagram-container"/>
        ) : (
          <p className="text-sm">Diagram will appear here 🚀</p>
        )}
      </div>
    </div>
  );
}