export default function Home() {
    const stats = [
        { label: "Total Tasks", value: "--", badge: "From Todo", color: "#eef1ff" },
        { label: "Posts Loaded", value: "100", badge: "JSONPlaceholder", color: "#f0fdf4" },
        { label: "List Items", value: "1,200", badge: "Memoised", color: "#fff7ed" },
        { label: "Components", value: "12+", badge: "Reusable", color: "#fdf4ff" },
    ];

    const features = [
        {
            title: "Task 1 - Advanced Todo",
            desc: "Add, edit, delete tasks. Filter by All / Pending / Completed. Data persists in localStorage.",
        },
        {
            title: "Task 2 - API Integration",
            desc: "Fetches 100 posts from JSONPlaceholder. Debounced search, loader, error handling, pagination.",
        },
        {
            title: "Task 3 - Performance",
            desc: "1,200 items with React.memo, useMemo, useCallback to prevent unnecessary re-renders.",
        },
        {
            title: "Task 4 - Dashboard",
            desc: "This very page — sidebar nav, header with user profile, responsive layout.",
        },
    ];

    return (
        <div>
            <p className="page-title">Dashboard Overview</p>
            <p className="page-subtitle">
                A summary of all 4 frontend assignment tasks in one place.
            </p>

            <div className="stats-row">
                {stats.map((s) => (
                    <div
                        className="stat-card"
                        key={s.label}
                        style={{
                            borderTop: `3px solid ${s.color === "#eef1ff"
                                    ? "var(--primary)"
                                    : s.color === "#f0fdf4"
                                        ? "var(--success)"
                                        : s.color === "#fff7ed"
                                            ? "var(--accent)"
                                            : "#a855f7"
                                }`,
                        }}
                    >
                        <div className="stat-label">{s.label}</div>
                        <div className="stat-value">{s.value}</div>
                        <div className="stat-badge" style={{ background: s.color }}>
                            {s.badge}
                        </div>
                    </div>
                ))}
            </div>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                    gap: 14,
                }}
            >
                {features.map((f) => (
                    <div className="card" key={f.title}>
                        <div className="card-title">{f.title}</div>
                        <p style={{ fontSize: "0.84rem", color: "var(--text-light)", lineHeight: 1.6 }}>
                            {f.desc}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
