import React, { useState } from "react";
import { Dropdown, Checkbox, Button } from "rsuite";

interface FilterDropdownProps {
  title: string;
  options: string[];
  onApply: (selected: string[]) => void;
  onClear?: () => void;
}

const FilterDropdown: React.FC<FilterDropdownProps> = ({ title, options, onApply, onClear }) => {
  const [selected, setSelected] = useState<string[]>([]);

  const toggleOption = (option: string) => {
    setSelected(prev =>
      prev.includes(option) ? prev.filter(o => o !== option) : [...prev, option]
    );
  };

  const handleClear = () => {
    setSelected([]);
    onClear?.();
  };

  const handleApply = () => {
    onApply(selected);
  };

  return (
    <Dropdown title={title} className=" text-white text-start bg-black px-2 py-1 rounded-md"
     
    >
      <div style={{ padding: "10px", width: "250px" }} className="bg-black mt-1 rounded-md h-72 right-0 absolute">
        <div style={{ maxHeight: "210px", overflowY: "auto" }} className="custom-scrollbar">
          {options.map((option, index) => (
            <div key={index} style={{ marginBottom: "6px" }} className="flex " >
              <Checkbox className="bg-red-0 me-3"
                checked={selected.includes(option)}
                onChange={() => toggleOption(option)}
              >
            
              </Checkbox>
                  {option}
            </div>
          ))}
        </div>
       <hr />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "12px" }} className="px-2 pt-3 ">
          <Button appearance="subtle" color="red" size="sm" onClick={handleClear } className="text-red-700 font-bold rounded-md border border-red-800 px-2">
            Clear Filters
          </Button>
          <Button appearance="primary" size="sm" onClick={handleApply} className="text-green-700 text-sm font-bold rounded-md border border-green-800 px-2">
            Apply Filters
          </Button>
        </div>
      </div>
    </Dropdown>
  );
};

export default FilterDropdown;
