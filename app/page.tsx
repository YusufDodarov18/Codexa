"use client";
import { useState } from "react";

function page() {
  const [code, setCode] = useState("");
  const [output, setOutput] = useState("");

  async function handleRunCode() {
    const res = await fetch("/api/run", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code }),
    });

    const data = await res.json();
    setOutput(data.output || data.error);
  }

  return (
    <div className="relative min-h-screen flex flex-col">
      <header className="fixed top-0 left-0 right-0 flex justify-center items-center py-4 px-3 border-b-[1px] border-b-[#bababa]">
        <h1 className="font-bold">Simple Code Editor</h1>
      </header>
      <button
        onClick={handleRunCode}
        className="bg-[#01ac40] text-white flex justify-center items-center absolute right-1 p-2 top-2 rounded-[5px] cursor-pointer "
      >
        <span className="hidden md:block">Run</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          height="24px"
          viewBox="0 -960 960 960"
          width="24px"
          fill="#e3e3e3"
        >
          <path d="M320-200v-560l440 280-440 280Zm80-280Zm0 134 210-134-210-134v268Z" />
        </svg>
      </button>

      <main className="flex-1 pt-[67px] flex flex-col md:flex-row">
        <section className="flex-1 min-h-0 flex">
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full h-full outline-0 border-0 resize-none pl-3 font-mono text-sm"
          ></textarea>
        </section>

        <section className="w-[360px] border-l  p-3 font-mono text-sm">
          <div className="flex items-center gap-2 mb-3">
            <span className="ml-2 text-xs">OUTPUT</span>
          </div>
          <div className=" p-2 rounded min-h-[200px]">
            <p className="text-green-400">
              {output || "$ output will appear here..."}
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default page;
