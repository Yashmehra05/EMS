import React, { useEffect, useState } from "react";
import { getEmployees, getHighest, deleteEmployee } from "./services/employees";
import { motion, AnimatePresence } from "framer-motion";

export default function EmployeeList({ refreshKey }) {
  const [items, setItems] = useState([]);
  const [highest, setHighest] = useState(null);
  const [search, setSearch] = useState("");

  const load = async () => {
    try {
      const res = await getEmployees();
      setItems(res.data || []);
    } catch (err) {
      console.error(err);
      setItems([]);
    }
    try {
      const hi = await getHighest();
      setHighest(hi.data);
    } catch {}
  };

  useEffect(()=> { load(); }, [refreshKey]);

  const remove = async (id) => {
    if (!confirm("Delete employee?")) return;
    await deleteEmployee(id);
    load();
  };

  const filtered = items.filter(e =>
    (e.name||"").toLowerCase().includes(search.toLowerCase()) ||
    (e.department||"").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <motion.div initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} transition={{duration:0.5}} className="card table-card">
      <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12}}>
        <div>
          <div style={{fontSize:18, fontWeight:800, color:"var(--accent-1)"}}>Employees</div>
          <div style={{fontSize:13, color:"var(--muted)"}}>Manage employees below</div>
        </div>

        <input placeholder="Search name or department..." value={search} onChange={(e)=>setSearch(e.target.value)} className="form-input" style={{width:280}} />
      </div>

      {highest && <div style={{marginBottom:12, padding:10, borderRadius:10, background:"#ecfdf5", color:"#065f46", fontWeight:700}}>Highest Salary: {highest.name} — ₹{highest.salary}</div>}

      <div style={{overflowX:"auto"}}>
        <table className="table" style={{width:"100%", borderCollapse:"collapse"}}>
          <thead className="table-head">
            <tr>
                <th style={{textAlign:"center"}}>ID</th>
                <th style={{textAlign:"left"}}>Name</th>
                <th style={{textAlign:"center"}}>Department</th>
                <th style={{textAlign:"right"}}>Salary</th>
                <th style={{textAlign:"center"}}>Actions</th>
            </tr>
            </thead>

          <AnimatePresence>
            <tbody>
  {filtered.map((e,i) => (
    <motion.tr 
      key={e.id} 
      initial={{opacity:0, x:-8}} 
      animate={{opacity:1, x:0}} 
      exit={{opacity:0, x:8}} 
      transition={{duration:0.35, delay:i*0.03}}
    >
      <td style={{textAlign:"center"}}>{e.id}</td>
      <td style={{fontWeight:700, textAlign:"left"}}>{e.name}</td>
      <td style={{textAlign:"center"}}>{e.department}</td>
      <td style={{textAlign:"right"}}>₹{e.salary}</td>
      <td style={{textAlign:"center"}}>
        <motion.button 
          whileHover={{scale:1.04}} 
          onClick={()=>remove(e.id)} 
          className="btn-primary" 
          style={{background:"#ef4444"}}
        >
          Delete
        </motion.button>
      </td>
    </motion.tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="5" style={{textAlign:"center", padding:28, color:"var(--muted)"}}>No employees yet — add one using the form above.</td>
                </tr>
              )}
            </tbody>
          </AnimatePresence>
        </table>
      </div>
    </motion.div>
  );
}
