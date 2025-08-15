import React, { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim() !== "") {
      onSearch(query);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="ابحث عن فيلم..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          padding: "8px",
          fontSize: "16px",
          width: "250px",
          marginRight: "10px"
        }}
      />
      <button type="submit" style={{ padding: "8px 15px", fontSize: "16px" }}>
        بحث
      </button>
    </form>
  );
}
