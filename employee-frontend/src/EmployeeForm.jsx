import React, { useState } from "react";
import { addManager, addDeveloper } from "./services/employees";
import { motion } from "framer-motion";

export default function EmployeeForm({ onSaved }){
  const [type, setType] = useState("MANAGER");
  const [form, setForm] = useState({ name:"", department:"", baseSalary:"", bonus:"", programmingLanguage:"" });
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => setForm({...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try{
      if(type==="MANAGER"){
        await addManager({ name: form.name, department: form.department, baseSalary: Number(form.baseSalary), bonus: Number(form.bonus || 0) });
      } else {
        await addDeveloper({ name: form.name, department: form.department, baseSalary: Number(form.baseSalary), programmingLanguage: form.programmingLanguage });
      }
      setForm({ name:"", department:"", baseSalary:"", bonus:"", programmingLanguage:"" });
      onSaved && onSaved();
    }catch(err){
      alert("Save failed. Is backend running?");
      console.error(err);
    }finally{ setSaving(false); }
  };

  return (
    <motion.form onSubmit={submit} initial={{opacity:0, y:12}} animate={{opacity:1,y:0}} transition={{duration:0.5}} className="card">
      <h3 style={{fontSize:20, fontWeight:800, color:"var(--accent-1)", marginBottom:12}}>Add Employee</h3>

      <div style={{display:"grid", gap:12}}>
        <select value={type} onChange={(e)=>setType(e.target.value)} className="form-select">
          <option value="MANAGER">Manager</option>
          <option value="DEVELOPER">Developer</option>
        </select>

        <input name="name" placeholder="Full name" value={form.name} onChange={handleChange} className="form-input" required />
        <input name="department" placeholder="Department" value={form.department} onChange={handleChange} className="form-input" required />
        <input name="baseSalary" placeholder="Base salary (₹)" value={form.baseSalary} onChange={handleChange} type="number" className="form-input" required />

        {type==="MANAGER" ? (
          <input name="bonus" placeholder="Bonus (₹)" value={form.bonus} onChange={handleChange} type="number" className="form-input" />
        ) : (
          <input name="programmingLanguage" placeholder="Primary programming language" value={form.programmingLanguage} onChange={handleChange} className="form-input" />
        )}

        <div style={{display:"flex", gap:12, marginTop:6}}>
          <motion.button whileHover={{scale:1.03}} type="submit" className="btn-primary" disabled={saving}>
            {saving ? "Saving..." : "Save Employee"}
          </motion.button>
          <button type="button" onClick={()=> setForm({ name:"", department:"", baseSalary:"", bonus:"", programmingLanguage:"" })} className="btn-ghost">Reset</button>
        </div>
      </div>
    </motion.form>
  );
}
