import { useState } from 'react';
import api, { message, useFetch } from '../api';

const empty = { name: '', phone: '', email: '', relationship: '' };

export default function Contacts() {
  const { data, error, reload } = useFetch('/contacts');
  const [form, setForm] = useState(empty);
  const [problem, setProblem] = useState('');
  const reset = () => setForm(empty);
  async function run(request) {
    try { await request(); setProblem(''); reload(); return true; }
    catch (e) { setProblem(message(e)); return false; }
  }
  async function save(e) {
    e.preventDefault();
    if (await run(() => (form._id ? api.put(`/contacts/${form._id}`, form) : api.post('/contacts', form)))) reset();
  }
  const remove = (c) => window.confirm(`Delete ${c.name}?`) && run(() => api.delete(`/contacts/${c._id}`)).then(reset);
  return (
    <>
      <h1>Trusted contacts</h1>
      <form className="card" onSubmit={save}>
        {Object.keys(empty).map((key) => (
          <input key={key} type={key === 'email' ? 'email' : 'text'} placeholder={key[0].toUpperCase() + key.slice(1)}
            value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} required />
        ))}
        <button>{form._id ? 'Save changes' : 'Add contact'}</button>
        {form._id && <button type="button" className="ghost" onClick={reset}>Cancel</button>}
      </form>
      {(error || problem) && <p className="error">{error || problem}</p>}
      {!data && !error && <p>Loading…</p>}
      {data?.length === 0 && <p>No contacts yet. Add one above.</p>}
      <div className="grid">{data?.map((c) => (
        <div className="card" key={c._id}>
          <h3>{c.name}</h3><p>{c.relationship}<br /><a href={`tel:${c.phone}`}>{c.phone}</a><br />{c.email}</p>
          <button onClick={() => setForm(c)}>Edit</button> <button className="ghost" onClick={() => remove(c)}>Delete</button>
        </div>
      ))}</div>
    </>
  );
}
