import { useState } from "react";
import "./SearchQuery.css";

export default function SearchQuery({
  items,
  fields,
  placeholder,
  renderItem,
  onSelect,
}) {
  const [search, setSearch] = useState("");
  //filter search based on inputted characters
  const filtered = items.filter((item) =>
    fields.some((field) =>
      String(item[field] ?? "")
        .toLowerCase()
        .includes(search.toLowerCase()),
    ),
  );

  return (
    <div className="search-query">
      <input
        placeholder={placeholder || "Search..."}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {search &&
        filtered.map((item, i) => (
          <div
            key={i}
            className="result-item"
            onClick={() => onSelect && onSelect(item)}
          >
            {renderItem(item)}
          </div>
        ))}
    </div>
  );
}
