import { useState } from "react";
import { X } from "lucide-react";

export default function IssueForm({ issue, onSubmit, onCancel }) {

    const [form, setForm] = useState({
        title: issue?.title || "",
        description: issue?.description || "",
        category: issue?.category || "Bug",
        priority: issue?.priority || "Medium",
        status: issue?.status || "Open"
    });

    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const change = (event) => {
        setForm({
            ...form,
            [event.target.name]: event.target.value
        });
    };

    const submit = async (event) => {
        event.preventDefault();
        setError("");
        setSaving(true);

        try {
            await onSubmit(form);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to save issue."
            );
        } finally {
            setSaving(false);
        }
    };

    const inputClass =
        "mt-2 w-full rounded-lg border border-slate-300 bg-white p-3";

    const fields = [
        { name: "category", options: ["Bug", "Feature Request", "Improvement"] },
        { name: "priority", options: ["Low", "Medium", "High", "Critical"] },
        { name: "status", options: ["Open", "In Progress", "Resolved"] }
    ];

    return (
        <section className="mb-6 rounded-xl border border-slate-200 bg-white p-6">

            <div className="mb-5 flex items-center justify-between">
                <h2 className="text-xl font-bold">
                    {issue ? "Edit issue" : "Create issue"}
                </h2>

                <button onClick={onCancel} disabled={saving} aria-label="Close form">
                    <X size={22} />
                </button>
            </div>

            {error && <p role="alert" className="mb-4 text-red-600">{error}</p>}

            <form onSubmit={submit} className="space-y-4">

                <label className="block text-sm font-medium">
                    Issue title
                    <input
                        name="title"
                        value={form.title}
                        onChange={change}
                        required
                        minLength={3}
                        maxLength={150}
                        className={inputClass}
                    />
                </label>

                <label className="block text-sm font-medium">
                    Description
                    <textarea
                        name="description"
                        value={form.description}
                        onChange={change}
                        required
                        maxLength={2000}
                        rows={4}
                        className={inputClass}
                    />
                </label>

                <div className="grid gap-4 sm:grid-cols-3">

                    {fields.map(field => (
                        <label key={field.name} className="text-sm font-medium capitalize">
                            {field.name}
                            <select
                                name={field.name}
                                value={form[field.name]}
                                onChange={change}
                                className={inputClass}
                            >
                                {field.options.map(option => (
                                    <option key={option}>{option}</option>
                                ))}
                            </select>
                        </label>
                    ))}

                </div>

                <div className="flex justify-end gap-3">

                    <button
                        type="button"
                        onClick={onCancel}
                        disabled={saving}
                        className="rounded-lg border border-slate-300 px-4 py-2"
                    >
                        Cancel
                    </button>

                    <button
                        disabled={saving}
                        className="rounded-lg bg-indigo-600 px-4 py-2 text-white"
                    >
                        {saving ? "Saving..." : "Save issue"}
                    </button>

                </div>

            </form>

        </section>
    );
}