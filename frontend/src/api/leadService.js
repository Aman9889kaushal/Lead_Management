import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL || "";

export const fetchLeads = async (query = "") => {
  const res = await axios.get(`${API_BASE}/api/leads`, { params: { q: query } });
  return res.data;
};

export const createLead = async (payload) => {
  const res = await axios.post(`${API_BASE}/api/leads`, payload);
  return res.data;
};
