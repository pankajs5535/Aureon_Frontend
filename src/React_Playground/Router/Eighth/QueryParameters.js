import { useSearchParams } from "react-router-dom";

export default function QueryParameters() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") || "All";
  const keyword = searchParams.get("q") || "";
  const chooseCategory = value => {
    const next = new URLSearchParams(searchParams);
    if (value === "All") next.delete("category");
    else next.set("category", value);
    setSearchParams(next);
  };
  return (
    <section>
      <h2>Router 08 - Query Parameters</h2>
      <label>Search: <input value={keyword} onChange={event => {
        const next = new URLSearchParams(searchParams);
        if (event.target.value) next.set("q", event.target.value);
        else next.delete("q");
        setSearchParams(next);
      }} /></label>
      <p>Category: {category}</p>
      <button onClick={() => chooseCategory("All")}>All</button>{" "}
      <button onClick={() => chooseCategory("Electronics")}>Electronics</button>{" "}
      <button onClick={() => chooseCategory("Furniture")}>Furniture</button>
      <p>Current URL query: {searchParams.toString() || "(none)"}</p>
    </section>
  );
}
