import { useState } from "react";
import { Smile, Frown, Meh } from "lucide-react";

export default function FeedbackForm() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="w-full bg-transparent mx-auto p-6  text-white rounded-xl shadow-lg">

      <h2 className="text-xl font-semibold mb-4">Share your Feedback!</h2>
      <div className="flex space-x-3 mb-4">
        {[
          { icon: <Frown className="w-6 h-6" />, id: 1 },
          { icon: <Meh className="w-6 h-6" />, id: 2 },
          { icon: <Smile className="w-6 h-6" />, id: 3 },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setSelected(item.id)}
            className={`p-3 border rounded-lg ${
              selected === item.id ? "bg-white text-black" : "border-gray-500"
            }`}
          >
            {item.icon}
          </button>
        ))}
      </div>

    
      <label className="block text-sm mb-2">
        Got suggestions? We'd love to hear them!{" "}
        <span className="text-gray-400">(Optional)</span>
      </label>
      <textarea
        className="w-full h-32 p-2 rounded-lg bg-gray-900 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-400 mb-6"
        placeholder="Type your feedback..."
      />

        
      <div className="flex justify-between items-center">
        <div className="text-sm space-x-4 text-gray-400">
          <a href="#" className="hover:underline">
            Privacy Policy
          </a>
          <a href="#" className="hover:underline">
            Help Center
          </a>
        </div>

      </div>
    </div>
  );
}
