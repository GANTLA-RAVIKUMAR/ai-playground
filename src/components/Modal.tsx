export default function Modal() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-lg text-slate-900 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100">
      <h2 className="text-xl font-bold mb-4 text-slate-900 dark:text-slate-100">Save Template</h2>
      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:scale-105 transition">
        Save
      </button>
    </div>
  );
}
