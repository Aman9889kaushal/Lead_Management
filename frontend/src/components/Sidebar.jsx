
export default function Sidebar() {
  const link = (hash, label) => (
    <a href={hash} className={"flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-100 " + 
      (location.hash === hash ? "bg-gray-100 font-semibold" : "")}>
      {label}
    </a>
  );
  return (
    <aside className="w-60 border-r bg-white h-screen sticky top-0 p-4">
      <div className="text-2xl font-bold mb-6">LeadCRM</div>
      <nav className="space-y-1">
        {link("#/leads", "Dashboard")}
        {link("#/leads-management", "Leads Management")}
      </nav>
    </aside>
  );
}
