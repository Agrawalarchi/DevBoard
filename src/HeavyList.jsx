import { useState, useMemo, useCallback, memo } from "react";

const ALL_ITEMS = Array.from({ length: 1200 }, (_, i) => ({
    id: i + 1,
    label: `Task item #${i + 1}`,
    category: i % 3 === 0 ? "Work" : i % 3 === 1 ? "Personal" : "Shopping",
    priority: i % 4 === 0 ? "High" : i % 4 === 1 ? "Medium" : "Low",
}));

const ListRow = memo(function ListRow({ item, highlighted, onHighlight }) {
    return (
        <div
            className={`perf-item ${highlighted ? "highlighted" : ""}`}
            onClick={() => onHighlight(item.id)}
        >
            <span>
                #{item.id} — {item.label}
            </span>
            <span className="perf-badge">{item.category}</span>
        </div>
    );
});

export default function HeavyList() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [highlighted, setHighlighted] = useState(null);

    const filtered = useMemo(() => {
        return ALL_ITEMS.filter((item) => {
            const matchCat = category === "All" || item.category === category;
            const matchSearch = item.label
                .toLowerCase()
                .includes(search.toLowerCase());
            return matchCat && matchSearch;
        });
    }, [search, category]);

    const handleHighlight = useCallback((id) => {
        setHighlighted((prev) => (prev === id ? null : id));
    }, []);

    return (
        <div className="page-section">
            <p className="page-title">Performance Demo</p>
            <p className="page-subtitle">
                1,200 items — memoization keeps rendering snappy. Click a row to highlight it.
            </p>

            <div className="card">
                <div className="perf-controls">
                    <input
                        className="search-input"
                        style={{ maxWidth: 280 }}
                        placeholder="Filter items..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        style={{
                            padding: "8px 12px",
                            borderRadius: "var(--radius)",
                            border: "1px solid var(--border)",
                            fontSize: "0.88rem",
                            fontFamily: "inherit",
                            background: "var(--white)",
                            cursor: "pointer",
                        }}
                    >
                        {["All", "Work", "Personal", "Shopping"].map((c) => (
                            <option key={c}>{c}</option>
                        ))}
                    </select>

                    <span className="perf-counter">
                        Showing {filtered.length} / {ALL_ITEMS.length} items
                    </span>

                    {highlighted && (
                        <button
                            className="btn btn-sm btn-ghost"
                            onClick={() => setHighlighted(null)}
                        >
                            Clear highlight
                        </button>
                    )}
                </div>

                <div
                    style={{
                        background: "#fffbeb",
                        border: "1px solid #fde68a",
                        borderRadius: "var(--radius)",
                        padding: "10px 14px",
                        fontSize: "0.8rem",
                        color: "#92400e",
                        marginBottom: 12,
                    }}
                >
                    Uses React.memo on each row, useMemo for the filtered array, and useCallback for the click handler.
                </div>

                <div className="perf-list">
                    {filtered.length === 0 ? (
                        <div className="empty-state">No items match your filter.</div>
                    ) : (
                        filtered.map((item) => (
                            <ListRow
                                key={item.id}
                                item={item}
                                highlighted={highlighted === item.id}
                                onHighlight={handleHighlight}
                            />
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
