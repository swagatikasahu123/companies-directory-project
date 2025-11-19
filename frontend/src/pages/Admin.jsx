import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL;

const Admin = () => {
  const [companies, setCompanies] = useState([]);
  const [form, setForm] = useState({
    name: "", industry: "", location: "", website: "", description: ""
  });
  const [editId, setEditId] = useState(null);

  const fetchData = async () => {
    const res = await axios.get(API_URL, { params: { limit: 100 } });
    setCompanies(res.data.companies);
  };

  useEffect(() => { fetchData(); }, []);

  const submitForm = async (e) => {
    e.preventDefault();

    if (editId) {
      await axios.put(`${API_URL}/${editId}`, form);
    } else {
      await axios.post(API_URL, form);
    }

    setForm({ name: "", industry: "", location: "", website: "", description: "" });
    setEditId(null);
    fetchData();
  };

  const editCompany = (c) => {
    setEditId(c._id);
    setForm(c);
  };

  const deleteCompany = async (id) => {
    if (!window.confirm("Delete this company?")) return;
    await axios.delete(`${API_URL}/${id}`);
    fetchData();
  };

  return (
    <div>
      <h3>{editId ? "Edit Company" : "Add Company"}</h3>

      <form className="card p-3 mb-4" onSubmit={submitForm}>
        <div className="row g-2">
          <div className="col-md-6">
            <input className="form-control" placeholder="Name" value={form.name}
                   onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="col-md-6">
            <input className="form-control" placeholder="Industry" value={form.industry}
                   onChange={(e) => setForm({ ...form, industry: e.target.value })} />
          </div>
          <div className="col-md-6">
            <input className="form-control" placeholder="Location" value={form.location}
                   onChange={(e) => setForm({ ...form, location: e.target.value })} />
          </div>
          <div className="col-md-6">
            <input className="form-control" placeholder="Website" value={form.website}
                   onChange={(e) => setForm({ ...form, website: e.target.value })} />
          </div>
          <div className="col-12">
            <textarea className="form-control" placeholder="Description" value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}></textarea>
          </div>
        </div>

        <button className="btn btn-primary mt-3">{editId ? "Update" : "Add"}</button>
      </form>

      <div className="list-group">
        {companies.map(c => (
          <div key={c._id} className="list-group-item d-flex justify-content-between">
            <div>
              <strong>{c.name}</strong>  
              <div className="text-muted small">{c.industry} • {c.location}</div>
            </div>

            <div>
              <button className="btn btn-sm btn-outline-secondary me-2" onClick={() => editCompany(c)}>Edit</button>
              <button className="btn btn-sm btn-outline-danger" onClick={() => deleteCompany(c._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Admin;
