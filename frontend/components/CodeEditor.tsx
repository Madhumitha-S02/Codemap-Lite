"use client";

import Editor from "@monaco-editor/react";
import { useEffect, useState } from "react";

type Props = {
  code: string;
  setCode: (value: string) => void;
};

export default function CodeEditor({ code, setCode }: Props) {
  const [theme, setTheme] = useState("vs-dark");

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const isLight = document.documentElement.classList.contains("light");
      setTheme(isLight ? "vs-light" : "vs-dark");
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="h-full bg-[#020617] p-2">
      <Editor
        height="100%"
        language="python"
        value={code}
        onChange={(value) => setCode(value || "")}
        theme={theme}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          placeholder: "Type your code here...", // ❌ Monaco ignores this
        }}
      />
    </div>
  );
}
