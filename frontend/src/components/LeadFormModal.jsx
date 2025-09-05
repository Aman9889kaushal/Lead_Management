import { useState } from "react";

const initial = {
  name: "",
  phone: "",
  altPhone: "",
  email: "",
  altEmail: "",
  status: "New",
  qualification: "High School",
  interest: "Web Development",
  source: "Website",
  assignedTo: "John Doe",
  jobInterest: "",
  state: "",
  city: "",
  passoutYear: "",
  heardFrom: ""
};

export default function LeadFormModal({ open, onClose, onCreate }) {
  const [form, setForm] = useState(initial);
  const [err, setErr] = useState("");

  if (!open) return null;

  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    if (!form.name?.trim()) return "Name is required";
    if (!form.phone?.trim()) return "Phone is required";
    if (form.email && !/\S+@\S+\.\S+/.test(form.email)) return "Invalid email";
    return "";
  };

  const submit = async (e) => {
    e.preventDefault();
    const v = validate();
    if (v) { setErr(v); return; }
    await onCreate(form);
    setForm(initial);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative w-[420px] max-h-[90vh] overflow-auto bg-white rounded-2xl shadow-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Add Lead</h3>
          <button onClick={onClose} aria-label="Close" className="text-gray-500 hover:text-gray-700">✕</button>
        </div>
        {err && <p className="text-sm text-red-600 mb-2">{err}</p>}
        <form onSubmit={submit} className="grid grid-cols-2 gap-3">
          <label className="col-span-1 text-sm">
            <span className="block mb-1">Name</span>
            <input name="name" value={form.name} onChange={set} className="w-full border rounded-lg px-3 py-2" />
          </label>
          <label className="col-span-1 text-sm">
            <span className="block mb-1">Phone</span>
            <input name="phone" value={form.phone} onChange={set} className="w-full border rounded-lg px-3 py-2" />
          </label>

          <label className="col-span-1 text-sm">
            <span className="block mb-1">Alt. Phone</span>
            <input name="altPhone" value={form.altPhone} onChange={set} className="w-full border rounded-lg px-3 py-2" />
          </label>
          <label className="col-span-1 text-sm">
            <span className="block mb-1">Email</span>
            <input name="email" value={form.email} onChange={set} className="w-full border rounded-lg px-3 py-2" />
          </label>

          <label className="col-span-1 text-sm">
            <span className="block mb-1">Alt. Email</span>
            <input name="altEmail" value={form.altEmail} onChange={set} className="w-full border rounded-lg px-3 py-2" />
          </label>
          <label className="col-span-1 text-sm">
            <span className="block mb-1">Status</span>
            <select name="status" value={form.status} onChange={set} className="w-full border rounded-lg px-3 py-2">
              <option>New</option>
              <option>Qualified</option>
              <option>Follow-Up</option>
              <option>Converted</option>
            </select>
          </label>

          <label className="col-span-1 text-sm">
            <span className="block mb-1">Qualification</span>
            <select name="qualification" value={form.qualification} onChange={set} className="w-full border rounded-lg px-3 py-2">
              <option>High School</option>
              <option>Bachelors</option>
              <option>Masters</option>
              <option>PhD</option>
              <option>Other</option>
            </select>
          </label>
          <label className="col-span-1 text-sm">
            <span className="block mb-1">Interest Field</span>
            <select name="interest" value={form.interest} onChange={set} className="w-full border rounded-lg px-3 py-2">
              <option>Web Development</option>
              <option>Mobile Development</option>
              <option>Data Science</option>
              <option>Digital Marketing</option>
              <option>UI/UX Design</option>
            </select>
          </label>

          <label className="col-span-1 text-sm">
            <span className="block mb-1">Source</span>
            <select name="source" value={form.source} onChange={set} className="w-full border rounded-lg px-3 py-2">
              <option>Website</option>
              <option>Social Media</option>
              <option>Cold Call</option>
              <option>Email Campaign</option>
              <option>Other</option>
            </select>
          </label>
          <label className="col-span-1 text-sm">
            <span className="block mb-1">Assigned To</span>
            <input name="assignedTo" value={form.assignedTo} onChange={set} className="w-full border rounded-lg px-3 py-2" />
          </label>

          <label className="col-span-1 text-sm">
            <span className="block mb-1">Job Interest</span>
            <input name="jobInterest" value={form.jobInterest} onChange={set} className="w-full border rounded-lg px-3 py-2" />
          </label>
          <label className="col-span-1 text-sm">
            <span className="block mb-1">State</span>
            <input name="state" value={form.state} onChange={set} className="w-full border rounded-lg px-3 py-2" />
          </label>

          <label className="col-span-1 text-sm">
            <span className="block mb-1">City</span>
            <input name="city" value={form.city} onChange={set} className="w-full border rounded-lg px-3 py-2" />
          </label>
          <label className="col-span-1 text-sm">
            <span className="block mb-1">Passout Year</span>
            <input name="passoutYear" value={form.passoutYear} onChange={set} className="w-full border rounded-lg px-3 py-2" />
          </label>

          <label className="col-span-2 text-sm">
            <span className="block mb-1">Heard From</span>
            <input name="heardFrom" value={form.heardFrom} onChange={set} className="w-full border rounded-lg px-3 py-2" />
          </label>

          <div className="col-span-2 flex justify-end gap-2 mt-2">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-lg border">Cancel</button>
            <button type="submit" className="px-4 py-2 rounded-lg bg-blue-600 text-white">Add Lead</button>
          </div>
        </form>
      </div>
    </div>
  );
}
