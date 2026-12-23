import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Plus, Pencil, Trash2, Search } from "lucide-react";

import api from "../services/api";
import IssueForm from "../components/IssueForm";

export default function Issues() {

    const [searchParams, setSearchParams] = useSearchParams();

    const [issues, setIssues] = useState([]);
    const [pagination, setPagination] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [refresh, setRefresh] = useState(0);

    const [showForm, setShowForm] = useState(
        searchParams.get("new") === "1"
    );

    const [editing, setEditing] = useState(null);
    const [deleting, setDeleting] = useState(null);
    const [page, setPage] = useState(1);

    const [filters, setFilters] = useState({
        search: "",
        status: "",
        priority: "",
        category: "",
        sort: "newest"
    });

    useEffect(() => {

        const controller = new AbortController();

        const loadIssues = async () => {

            setLoading(true);
            setError("");

            try {
                const params = Object.fromEntries(
                    Object.entries(filters).filter(([, value]) => value !== "")
                );

                const response = await api.get("/issues", {
                    params: { ...params, page, limit: 10 },
                    signal: controller.signal
                });

                setIssues(response.data.issues);
                setPagination(response.data.pagination);

            } catch (err) {

                if (err.code !== "ERR_CANCELED") {
                    setError(
                        err.response?.data?.message ||
                        "Unable to retrieve issues."
                    );
                }

            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        };

        const timer = setTimeout(loadIssues, 250);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };

    }, [filters, page, refresh]);

    const closeForm = () => {
        setShowForm(false);
        setEditing(null);
        setSearchParams({});
    };

    const saveIssue = async (data) => {

        if (editing) {
            await api.patch(`/issues/${editing._id}`, data);
        } else {
            await api.post("/issues", data);
            setPage(1);
        }

        closeForm();
        setRefresh(value => value + 1);
    };

    const deleteIssue = async (id) => {

        if (!window.confirm("Delete this issue permanently?")) {
            return;
        }

        setDeleting(id);

        try {
            await api.delete(`/issues/${id}`);

            if (issues.length === 1 && page > 1) {
                setPage(value => value - 1);
            }

            setRefresh(value => value + 1);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to delete issue."
            );
        } finally {
            setDeleting(null);
        }
    };

    const updateFilter = (name, value) => {
        setFilters(previous => ({
            ...previous,
            [name]: value
        }));

        setPage(1);
    };

    const priorityStyles = {
        Critical: "bg-red-100 text-red-700",
        High: "bg-orange-100 text-orange-700",
        Medium: "bg-amber-100 text-amber-700",
        Low: "bg-green-100 text-green-700"
    };

    const statusStyles = {
        Open: "bg-slate-100 text-slate-700",
        "In Progress": "bg-blue-100 text-blue-700",
        Resolved: "bg-green-100 text-green-700"
    };

    return (
        <div>

            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

                <div>
                    <h1 className="text-3xl font-bold">Issues</h1>
                    <p className="mt-2 text-slate-500">
                        Track and manage your development issues.
                    </p>
                </div>

                <button
                    onClick={() => {
                        setEditing(null);
                        setShowForm(true);
                    }}
                    className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-white"
                >
                    <Plus size={18} /> New issue
                </button>

            </div>

            {showForm && (
                <IssueForm
                    key={editing?._id || "new"}
                    issue={editing}
                    onSubmit={saveIssue}
                    onCancel={closeForm}
                />
            )}

            <div className="mb-6 flex flex-wrap gap-3">

                <div className="flex min-w-48 flex-1 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3">

                    <Search size={18} className="text-slate-400" />

                    <input
                        value={filters.search}
                        onChange={e => updateFilter("search", e.target.value)}
                        placeholder="Search issues..."
                        aria-label="Search issues"
                        className="w-full py-3 outline-none"
                    />

                </div>

                {[
                    ["status", ["Open", "In Progress", "Resolved"]],
                    ["priority", ["Low", "Medium", "High", "Critical"]],
                    ["category", ["Bug", "Feature Request", "Improvement"]]
                ].map(([name, options]) => (
                    <select
                        key={name}
                        value={filters[name]}
                        onChange={e => updateFilter(name, e.target.value)}
                        aria-label={`Filter by ${name}`}
                        className="rounded-lg border border-slate-300 bg-white p-3 text-sm"
                    >
                        <option value="">All {name}</option>
                        {options.map(option => (
                            <option key={option}>{option}</option>
                        ))}
                    </select>
                ))}

                <select
                    value={filters.sort}
                    onChange={e => updateFilter("sort", e.target.value)}
                    aria-label="Sort issues"
                    className="rounded-lg border border-slate-300 bg-white p-3 text-sm"
                >
                    <option value="newest">Newest first</option>
                    <option value="oldest">Oldest first</option>
                </select>

            </div>

            {error && <p role="alert" className="mb-4 text-red-600">{error}</p>}

            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">

                <table className="w-full text-left text-sm">

                    <thead className="bg-slate-50 text-slate-500">
                        <tr>
                            {["Issue", "Category", "Priority", "Status", "Created", "Actions"].map(heading => (
                                <th key={heading} className="whitespace-nowrap p-4 font-medium">
                                    {heading}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody>

                        {!loading && issues.map(issue => (
                            <tr key={issue._id} className="border-t border-slate-100">

                                <td className="p-4">
                                    <p className="font-semibold">{issue.title}</p>
                                    <p className="mt-1 max-w-xs truncate text-xs text-slate-500">
                                        {issue.description}
                                    </p>
                                </td>

                                <td className="whitespace-nowrap p-4">{issue.category}</td>

                                <td className="p-4">
                                    <span className={`whitespace-nowrap rounded-full px-3 py-1 text-xs ${priorityStyles[issue.priority]}`}>
                                        {issue.priority}
                                    </span>
                                </td>

                                <td className="p-4">
                                    <span className={`whitespace-nowrap rounded-full px-3 py-1 text-xs ${statusStyles[issue.status]}`}>
                                        {issue.status}
                                    </span>
                                </td>

                                <td className="whitespace-nowrap p-4 text-slate-500">
                                    {new Date(issue.createdAt).toLocaleDateString()}
                                </td>

                                <td className="p-4">
                                    <div className="flex gap-3">

                                        <button
                                            aria-label="Edit issue"
                                            onClick={() => {
                                                setEditing(issue);
                                                setShowForm(true);
                                                window.scrollTo({ top: 0, behavior: "smooth" });
                                            }}
                                            className="text-indigo-600"
                                        >
                                            <Pencil size={17} />
                                        </button>

                                        <button
                                            aria-label="Delete issue"
                                            disabled={deleting === issue._id}
                                            onClick={() => deleteIssue(issue._id)}
                                            className="text-red-600"
                                        >
                                            <Trash2 size={17} />
                                        </button>

                                    </div>
                                </td>

                            </tr>
                        ))}

                    </tbody>

                </table>

                {loading && (
                    <p className="p-10 text-center text-slate-500">Loading issues...</p>
                )}

                {!loading && !error && issues.length === 0 && (
                    <p className="p-10 text-center text-slate-500">No issues found.</p>
                )}

            </div>

            {pagination && (
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm">

                    <span className="text-slate-500">
                        {pagination.total} issues
                    </span>

                    <div className="flex items-center gap-3">

                        <button
                            disabled={page <= 1 || loading}
                            onClick={() => setPage(value => value - 1)}
                            className="rounded-lg border border-slate-300 bg-white px-4 py-2"
                        >
                            Previous
                        </button>

                        Page {page} of {Math.max(1, pagination.totalPages)}

                        <button
                            disabled={page >= pagination.totalPages || loading}
                            onClick={() => setPage(value => value + 1)}
                            className="rounded-lg border border-slate-300 bg-white px-4 py-2"
                        >
                            Next
                        </button>

                    </div>

                </div>
            )}

        </div>
    );
}