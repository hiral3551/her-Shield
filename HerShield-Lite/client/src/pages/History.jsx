import { useFetch } from '../api';
const when = (date) => new Date(date).toLocaleString();

export default function History() {
  const alerts = useFetch('/alerts');
  const sessions = useFetch('/safety');
  const state = ({ data, error }) => (error ? <p className="error">{error}</p> : !data ? <p>Loading…</p> : data.length === 0 && <p>None yet.</p>);
  return (
    <>
      <h1>Emergency history</h1>
      <h2>SOS alerts</h2>{state(alerts)}
      <div className="grid">{alerts.data?.map((a) => (
        <div className="card" key={a._id}>
          <h3>{when(a.createdAt)}</h3><p>Status: {a.status}</p>
          {a.latitude === null ? <p>No location</p> :
            <a href={`https://www.google.com/maps?q=${a.latitude},${a.longitude}`} target="_blank" rel="noreferrer">{a.latitude.toFixed(5)}, {a.longitude.toFixed(5)}</a>}
        </div>
      ))}</div>
      <h2>Check-ins</h2>{state(sessions)}
      <div className="grid">{sessions.data?.map((s) => (
        <div className="card" key={s._id}><h3>{when(s.startedAt)}</h3><p>{s.duration} minutes, {s.status}</p></div>
      ))}</div>
    </>
  );
}
