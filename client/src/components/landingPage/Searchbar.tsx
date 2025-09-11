import { useState } from "react";
import { Search } from "lucide-react";
import { projects } from "../../constants/fillers.constants"; // import your projects list

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<typeof projects>([]);

  const handleSearch = (value: string) => {
    setQuery(value);
    if (value.trim() === "") {
      setResults([]);
    } else {
      const filtered = projects.filter(
        (item) =>
          item.name.toLowerCase().includes(value.toLowerCase()) ||
          item.role.toLowerCase().includes(value.toLowerCase())
      );
      setResults(filtered);
    }
  };

  return (
    <div className="flex justify-center items-center w-full">
      <div className="relative w-full max-w-md">
        {/* Input */}
        <input
          type="text"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search experts by name or profession..."
          className="w-full py-2 pl-12 pr-4 text-black border shadow-2xl border-black rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <Search
          className="absolute left-4 top-1/2 transform -translate-y-1/2 text-black"
          size={20}
        />

        {/* Dropdown results */}
        {results.length > 0 && (
          <div className="absolute mt-2 w-full bg-white border border-gray-300 rounded-xl shadow-lg z-50 max-h-64 overflow-y-auto">
            <ul>
              {results.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center gap-3 px-4 py-2 cursor-pointer hover:bg-gray-100"
                  onClick={() => {
                    window.open(item.link, "_blank"); // open expert profile
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-medium text-gray-900">{item.name}</p>
                    <p className="text-sm text-gray-500">{item.role}</p>
                    <p className="text-xs text-gray-400">
                      {item.experience} years experience
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
