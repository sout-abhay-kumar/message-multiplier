import React, { useRef, useState } from "react";
import { Toaster, toast } from "sonner";

function App() {
  const [text, setText] = useState("Your multiple text shows here");
  const inputRef = useRef(null);
  const inputTimeRef = useRef(null);

  const multiplier = () => {
    let finalText = "";
    const value = inputRef.current.value;
    const time = Number(inputTimeRef.current.value);

    if (value && time > 0) {
      for (let i = 0; i < time; i++) {
        finalText += value + " ";
      }
      setText(finalText.trim());
    } else {
      toast.error("Please enter text and a valid number!");
    }
  };

  const handleClick = () => {
    multiplier();
  };

  const handleCopy = () => {
    if (text && text !== "Your multiple text shows here") {
      navigator.clipboard.writeText(text);
      toast.success("Copied to clipboard!");
    } else {
      toast.error("Nothing to copy!");
    }
  };

  return (
    <>
      <div className="text-center text-5xl m-8 text-blue-400 font-bold">
        <h1>Message Multiplier</h1>
      </div>

      {/* Input section */}
      <div className="flex justify-center items-center space-x-4">
        <input
          ref={inputRef}
          type="text"
          placeholder="Enter your text"
          className="w-64 h-12 mt-20 rounded-2xl text-2xl px-4 bg-blue-100 placeholder:text-gray-400 placeholder:text-center focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          ref={inputTimeRef}
          type="number"
          placeholder="Times"
          className="w-24 h-12 mt-20 rounded-2xl text-xl px-4 bg-blue-100 placeholder:text-gray-400 text-center focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <button
          onClick={handleClick}
          className="h-12 mt-20 px-6 rounded-2xl font-semibold text-blue-700 bg-blue-100 hover:bg-blue-200 transition"
        >
          Multiply
        </button>
      </div>

      {/* Output section */}
      <div className="bg-blue-300 h-80 rounded-4xl m-9 overflow-auto border">
        <p className="p-8 text-2xl wrap-break-words">{text}</p>
      </div>

      {/* Copy button */}
      <div>
        <Toaster position="top-center" />
        <button
          onClick={handleCopy}
          className="w-32 h-12 block mx-auto mb-10 rounded-2xl font-semibold text-blue-700 bg-blue-100 hover:bg-blue-200 transition"
        >
          Copy Text
        </button>
      </div>
    </>
  );
}

export default App;
