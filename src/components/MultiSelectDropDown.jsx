import { useState, useEffect, useRef } from "react"; //react imports handle clicks outside of dropdown
import "./MultiSelectDropDown.css";

export default function MultiSelectDropdown({
  label,
  options,
  selected,
  onChange,
  single,
}) {
  const [open, setOpen] = useState(false);
  //useRef will detect a clcik and whether it is inside or outside the dropdown div
  const ref = useRef(null);

  useEffect(() => {
    function handleClickOutside(field) {
      if (ref.current && !ref.current.contains(field.target)) {
        //ref.current detects if field is inside dropdown container , field.target is whatever field is was clicked on
        setOpen(false);
      }
    }
    //event listener to listen for clicks within whole page
    document.addEventListener("mousedown", handleClickOutside);
    //return function will close event listner when dropdown is no longer enabled
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleOption = (option) => {
    if (single) {
      //only allows 1 item to be selected
      onChange(option === selected ? "" : option);
      setOpen(false);
    } else {
      if (selected.includes(option)) {
        //select item and if its already selected remove it
        onChange(selected.filter((item) => item !== option));
      } else {
        onChange([...selected, option]);
      }
    }
  };

  const displayValue = single
    ? selected || "Select..."
    : selected.length > 0
      ? selected.join(", ")
      : "Select...";

  return (
    <div className="dropdown-container" ref={ref}>
      <label>{label}</label>

      {/* Dropdown box that triggers the open/close state on click */}
      <div className="dropdown-box" onClick={() => setOpen(!open)}>
        {displayValue}
      </div>
      {/* render the dropdown list based on the 'open' state */}
      {open && (
        <div className="dropdown-list">
          {options.map((option) => (
            <div
              key={option}
              // Dynamically applies the 'selected' class. 
            // Checks if it's a single selection or multi-select before validating.
              className={`dropdown-item ${single ? (option === selected ? "selected" : "") : selected.includes(option) ? "selected" : ""}`}
              onClick={() => toggleOption(option)}
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
