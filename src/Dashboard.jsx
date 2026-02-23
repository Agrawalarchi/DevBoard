import { useState } from "react";
import "./Dashboard.css";
import "./components.css";
import Home from "./Home";
import TodoApp from "./TodoApp";
import PostsApp from "./PostsApp";
import HeavyList from "./HeavyList";

const NAV = [
    { key: "home", label: "Home" },
    { key: "todo", label: "Todo App" },
    { key: "posts", label: "Posts Feed" },
    { key: "perf", label: "Performance" },
];

const PAGE_TITLES = {
    home: { title: "Dashboard", breadcrumb: "Overview" },
    todo: { title: "Todo App", breadcrumb: "Task 1 - Advanced Todo" },
    posts: { title: "Posts Feed", breadcrumb: "Task 2 - API Integration" },
    perf: { title: "Performance", breadcrumb: "Task 3 - Optimization" },
};

export default function Dashboard() {
    const [activePage, setActivePage] = useState("home");
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const closeSidebar = () => setSidebarOpen(false);

    const navigate = (key) => {
        setActivePage(key);
        closeSidebar();
    };

    const { title, breadcrumb } = PAGE_TITLES[activePage];

    return (
        <div className="dashboard-layout">
            <div
                className={`sidebar-overlay ${sidebarOpen ? "visible" : ""}`}
                onClick={closeSidebar}
            />

            <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
                <div className="sidebar-logo">
                    Dev<span>Board</span>
                </div>
                <nav className="sidebar-nav">
                    <div className="nav-label">Pages</div>
                    {NAV.map((item) => (
                        <button
                            key={item.key}
                            className={`nav-item ${activePage === item.key ? "active" : ""}`}
                            onClick={() => navigate(item.key)}
                        >
                            {item.label}
                        </button>
                    ))}
                </nav>

                <div
                    style={{
                        padding: "16px 20px",
                        borderTop: "1px solid var(--border)",
                        fontSize: "0.78rem",
                        color: "var(--text-light)",
                    }}
                >
                    Frontend Assignment · 2025
                </div>
            </aside>

            <header className="main-header">
                <div style={{ display: "flex", flexDirection: "column" }}>
                    <button
                        className="hamburger-btn"
                        onClick={() => setSidebarOpen((v) => !v)}
                        aria-label="Toggle sidebar"
                    >
                        Menu
                    </button>
                </div>

                <div style={{ marginLeft: 8 }}>
                    <div className="header-title">{title}</div>
                    <div className="header-breadcrumb">{breadcrumb}</div>
                </div>

                <div className="header-right">
                    <div className="header-user-info">
                        <span className="header-user-name">Kartikey</span>
                        <span className="header-user-role">Frontend Developer</span>
                    </div>
                    <div className="header-avatar" title="Kartikey">K</div>
                </div>
            </header>

            <main className="main-content">
                {activePage === "home" && <Home />}
                {activePage === "todo" && <TodoApp />}
                {activePage === "posts" && <PostsApp />}
                {activePage === "perf" && <HeavyList />}
            </main>
        </div>
    );
}
