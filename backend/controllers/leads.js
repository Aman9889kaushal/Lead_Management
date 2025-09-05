import Lead from "../models/Lead.js";
import { customAlphabet } from "nanoid";

// simple in-memory fallback
const id = customAlphabet('0123456789abcdefghijklmnopqrstuvwxyz', 10);
const memory = [];

const usingMemory = () => !Lead.db?.readyState || Lead.db.readyState !== 1;

export async function list(req, res) {
  try {
    const q = (req.query.q || "").toLowerCase();
    if (usingMemory()) {
      const filtered = memory.filter(l =>
        !q || JSON.stringify(l).toLowerCase().includes(q)
      ).sort((a,b)=> new Date(b.updatedAt||b.createdAt) - new Date(a.updatedAt||a.createdAt));
      return res.json(filtered);
    } else {
      const where = q ? { $text: { $search: q } } : {};
      const data = await Lead.find(where).sort({ updatedAt: -1 });
      return res.json(data);
    }
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}

export async function create(req, res) {
  try {
    const body = req.body || {};
    if (!body.name) return res.status(400).json({ error: "Name is required" });
    if (usingMemory()) {
      const now = new Date().toISOString();
      const doc = { _id: id(), createdAt: now, updatedAt: now, ...body };
      memory.unshift(doc);
      return res.status(201).json(doc);
    } else {
      const doc = await Lead.create(body);
      return res.status(201).json(doc);
    }
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}
