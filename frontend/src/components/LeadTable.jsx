function Badge({ children, color = "gray" }) {
  const colors = {
    gray: "bg-gray-100 text-gray-700",
    green: "bg-green-100 text-green-700",
    yellow: "bg-yellow-100 text-yellow-700",
    purple: "bg-purple-100 text-purple-700",
  };
  return <span className={`px-2 py-1 rounded-full text-xs ${colors[color]}`}>{children}</span>;
}

export default function LeadTable({ rows }) {
  const statusColor = (s) => ({
    "New": "yellow",
    "Qualified": "green",
    "Follow-Up": "yellow",
    "Converted": "purple"
  }[s] || "gray");

  return (
    <div className="bg-white rounded-2xl shadow mt-4 overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 text-gray-600">
          <tr>
            <th className="text-left p-3">Name</th>
            <th className="text-left p-3">Contact</th>
            <th className="text-left p-3">Status</th>
            <th className="text-left p-3">Qualification</th>
            <th className="text-left p-3">Interest</th>
            <th className="text-left p-3">Source</th>
            <th className="text-left p-3">Assigned To</th>
            <th className="text-left p-3">Updated At</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r._id} className="border-t">
              <td className="p-3 text-blue-700 hover:underline cursor-pointer">{r.name}</td>
              <td className="p-3">{r.phone || r.email}</td>
              <td className="p-3"><Badge color={statusColor(r.status)}>{r.status}</Badge></td>
              <td className="p-3">{r.qualification}</td>
              <td className="p-3">{r.interest}</td>
              <td className="p-3">{r.source}</td>
              <td className="p-3">{r.assignedTo}</td>
              <td className="p-3">{new Date(r.updatedAt || r.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
