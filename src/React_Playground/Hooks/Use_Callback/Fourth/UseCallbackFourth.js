import { memo, useCallback, useState } from "react";
const FilterButton = memo(({ label, onChoose }) => <button onClick={() => onChoose(label)}>{label}</button>);
export default function UseCallbackFourth() { const [filter, setFilter] = useState("All"); const choose = useCallback(value => setFilter(value), []); return <section><h2>useCallback 04 - Filter Controls</h2><FilterButton label="All" onChoose={choose} /><FilterButton label="Pending" onChoose={choose} /><FilterButton label="Done" onChoose={choose} /><p>Selected filter: {filter}</p></section>; }
