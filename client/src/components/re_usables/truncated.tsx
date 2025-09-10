import { useState, useRef, useEffect } from "react";

type TruncatedText={
  text:string
}

export const TruncatedText = ({ text }:TruncatedText) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showReadMore, setShowReadMore] = useState(false);
  const textRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    if (textRef.current) {
      // Check if text exceeds 3 lines
      const lineHeight = parseInt(getComputedStyle(textRef.current).lineHeight, 10);
      const maxHeight = lineHeight * 3;
      if (textRef.current.scrollHeight > maxHeight) {
        setShowReadMore(true);
      }
    }
  }, [text]);

  return (
    <div>
      <p
        ref={textRef}
        className={`transition-all duration-300 ${
          !isExpanded ? "line-clamp-3" : ""
        }`}
      >
        {text}
      </p>

      {showReadMore && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-blue-600 hover:underline"
        >
          {isExpanded ? "Read Less" : "Read More"}
        </button>
      )}
    </div>
  );
};