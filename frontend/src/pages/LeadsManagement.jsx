import { useEffect, useState } from "react";
import { fetchLeads, createLead } from "../api/leadService";
import LeadFormModal from "../components/LeadFormModal";
import FilterPanel from "../components/FilterPanel";
import LeadTable from "../components/LeadTable";

export default function LeadsManagement() {
  const [rows, setRows] = useState([]);
  const [search, setSearch] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(true);
  const [mode, setMode] = useState("AND");
  const [modalOpen, setModalOpen] = useState(false);

  const load = async () => {
    const data = await fetchLeads(search);
    setRows(data);
  };

  useEffect(() => { load(); }, []);

  const onCreate = async (payload) => {
    const created = await createLead(payload);
    setModalOpen(false);
    setRows((r) => [created, ...r]);
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Leads Management</h1>
        <div className="flex items-center gap-3">
          <button onClick={() => setFiltersOpen((v) => !v)} className="px-4 py-2 rounded-lg border flex items-center gap-2">
            <span>🧰</span>{filtersOpen ? "Hide Filters" : "Show Filters"}
          </button>
          <button onClick={() => setModalOpen(true)} className="px-4 py-2 rounded-lg bg-gray-900 text-white">
            Add New Lead
          </button>
        </div>
      </div>

      <div className="mt-4">
        <div className="flex items-center gap-2 bg-white border rounded-2xl px-4 py-3">
          <span>🔍</span>
          <input
            placeholder="Search by name, email or phone..."
            className="flex-1 outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e)=> { if(e.key==='Enter') load(); }}
          />
        </div>

        <FilterPanel
          open={filtersOpen}
          mode={mode}
          setMode={setMode}
          onClear={()=>{}}
          onApply={()=>{}}
        />

        <LeadTable rows={rows} />
      </div>

      <LeadFormModal open={modalOpen} onClose={()=>setModalOpen(false)} onCreate={onCreate} />
    </div>
  );
}
