import { useState, useEffect } from "react";

const API_URL = "https://jsonplaceholder.typicode.com/posts";
const PAGE_SIZE = 8;

function useDebounce(value, delay = 400) {
    const [debounced, setDebounced] = useState(value);
    useEffect(() => {
        const timer = setTimeout(() => setDebounced(value), delay);
        return () => clearTimeout(timer);
    }, [value, delay]);
    return debounced;
}

export default function PostsApp() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);

    const debouncedSearch = useDebounce(search, 400);

    useEffect(() => {
        const controller = new AbortController();
        setLoading(true);
        setError(null);

        fetch(API_URL, { signal: controller.signal })
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json();
            })
            .then((data) => {
                setPosts(data);
                setLoading(false);
            })
            .catch((err) => {
                if (err.name !== "AbortError") {
                    setError(err.message || "Failed to fetch posts.");
                    setLoading(false);
                }
            });

        return () => controller.abort();
    }, []);

    useEffect(() => {
        setPage(1);
    }, [debouncedSearch]);

    const filtered = posts.filter(
        (p) =>
            p.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
            p.body.toLowerCase().includes(debouncedSearch.toLowerCase())
    );

    const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    const getPageNums = () => {
        const nums = [];
        for (let i = 1; i <= totalPages; i++) {
            if (i === 1 || i === totalPages || (i >= page - 1 && i <= page + 1)) {
                nums.push(i);
            } else if (nums[nums.length - 1] !== "...") {
                nums.push("...");
            }
        }
        return nums;
    };

    return (
        <div className="page-section">
            <p className="page-title">Posts Feed</p>
            <p className="page-subtitle">
                Fetched from JSONPlaceholder — search across 100 posts.
            </p>

            <div className="card">
                <div className="search-row">
                    <input
                        className="search-input"
                        placeholder="Search posts by title or body..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    {search && (
                        <button className="btn btn-ghost" onClick={() => setSearch("")}>
                            Clear
                        </button>
                    )}
                </div>

                {loading && (
                    <div className="loader-wrap">
                        <div className="loader" />
                    </div>
                )}

                {error && (
                    <div className="error-box">
                        {error}{" "}
                        <button
                            className="btn btn-sm btn-ghost"
                            style={{ marginLeft: 8 }}
                            onClick={() => window.location.reload()}
                        >
                            Retry
                        </button>
                    </div>
                )}

                {!loading && !error && (
                    <>
                        {paginated.length === 0 ? (
                            <div className="empty-state">No posts match your search.</div>
                        ) : (
                            paginated.map((post) => (
                                <div key={post.id} className="post-item">
                                    <div className="post-id">Post #{post.id}</div>
                                    <div className="post-title">{post.title}</div>
                                    <div className="post-body">{post.body}</div>
                                </div>
                            ))
                        )}

                        {totalPages > 1 && (
                            <div className="pagination-row">
                                <button
                                    disabled={page === 1}
                                    onClick={() => setPage((p) => p - 1)}
                                >
                                    Prev
                                </button>

                                {getPageNums().map((n, i) =>
                                    n === "..." ? (
                                        <span
                                            key={`ellipsis-${i}`}
                                            style={{ color: "var(--text-light)", padding: "0 4px" }}
                                        >
                                            ...
                                        </span>
                                    ) : (
                                        <button
                                            key={n}
                                            className={page === n ? "active-page" : ""}
                                            onClick={() => setPage(n)}
                                        >
                                            {n}
                                        </button>
                                    )
                                )}

                                <button
                                    disabled={page === totalPages}
                                    onClick={() => setPage((p) => p + 1)}
                                >
                                    Next
                                </button>

                                <span className="pagination-info">
                                    {filtered.length} result{filtered.length !== 1 ? "s" : ""}
                                </span>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}
