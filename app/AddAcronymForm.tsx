"use client";

import { useState, useRef } from "react";
import { addAcronym } from "./actions";

export default function AddAcronymForm() {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(formData: FormData) {
    setError(null);
    setSuccess(false);
    setIsSubmitting(true);

    const result = await addAcronym(formData);
    setIsSubmitting(false);

    if (result?.error) {
      setError(result.error);
    } else {
      setSuccess(true);
      formRef.current?.reset();
    }
  }

  return (
    <section className="mb-10 p-6 bg-white rounded-xl border border-slate-200 shadow-sm">
      <h2 className="text-lg font-bold mb-1">Missing an Acronym?</h2>
      <p className="text-sm text-slate-600 mb-4">
        Submit a recursive acronym to add it to the public catalog.
      </p>

      <form ref={formRef} action={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Acronym *
            </label>
            <input
              name="acronym"
              type="text"
              required
              placeholder="e.g. TINT"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Recursive Expansion *
            </label>
            <input
              name="expansion"
              type="text"
              required
              placeholder="e.g. TINT Is Not TECO"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Category
            </label>
            <select
              name="category"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white focus:border-indigo-500 focus:outline-none"
            >
              <option value="Computing">Computing</option>
              <option value="Business">Business</option>
              <option value="Pop Culture">Pop Culture</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Year Coined
            </label>
            <input
              name="year"
              type="number"
              defaultValue={2026}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Short Description *
            </label>
            <input
              name="description"
              type="text"
              required
              placeholder="What does it refer to?"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>
        </div>

        {error && (
          <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
            {error}
          </p>
        )}

        {success && (
          <p className="text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
            Added! Your recursive acronym is now live in the catalog.
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="px-5 py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 disabled:opacity-50 transition cursor-pointer"
        >
          {isSubmitting ? "Validating & Saving..." : "Add to Dictionary"}
        </button>
      </form>
    </section>
  );
}
