export default function FilterPanel({ open, mode, setMode, onApply, onClear }) {
  if (!open) return null;
  return (
    <div className="bg-white rounded-2xl shadow border p-4 mt-4">
      <h3 className="text-lg font-semibold mb-3">Advanced Filters</h3>
      <div className="flex items-center gap-6 mb-4">
        <span>Match</span>
        <label className="flex items-center gap-2">
          <input type="radio" name="mode" checked={mode === "AND"} onChange={() => setMode("AND")} />
          <span>ALL conditions (AND)</span>
        </label>
        <label className="flex items-center gap-2">
          <input type="radio" name="mode" checked={mode === "OR"} onChange={() => setMode("OR")} />
          <span>ANY condition (OR)</span>
        </label>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm mb-1">Status</label>
          <select className="w-full border rounded-lg px-3 py-2">
            <option>Select status</option>
            <option>New</option>
            <option>Qualified</option>
            <option>Follow-Up</option>
            <option>Converted</option>
          </select>
        </div>
      </div>
      <div className="flex justify-between items-center mt-6">
        <button className="px-4 py-2 border rounded-lg" onClick={onClear}>Clear</button>
        <button className="px-4 py-2 bg-gray-900 text-white rounded-lg" onClick={onApply}>Apply Filters</button>
      </div>
    </div>
  );
}
