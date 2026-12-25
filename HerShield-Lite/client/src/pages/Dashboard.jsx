import { Link } from 'react-router-dom';
import { useFetch } from '../api';
import SosButton from '../components/SosButton';

export default function Dashboard() {
  const { data, error, reload } = useFetch('/dashboard');
  return (
    <>
      <h1>Welcome{data && `, ${data.name}`}</h1>
      {error && <p className="error">{error}</p>}
      <SosButton onSent={reload} />
      {!data ? !error && <p>Loading…</p> : <>
        <div className="grid">
          <div className="card">Trusted contacts<b>{data.contacts}</b></div>
          <div className="card">SOS alerts<b>{data.alertCount}</b></div>
          <div className="card">Safety status<strong>{data.safetyStatus}</strong></div>
        </div>
        <div className="card"><h3>Safety check-in</h3><Link to="/check-in">Start or view a check-in</Link></div>
        <div className="card"><h3>Recent activity</h3>
          {data.recent.length === 0 && <p>Nothing yet.</p>}
          {data.recent.map((r) => <p key={r.id}>{r.text}<br /><small>{new Date(r.at).toLocaleString()}</small></p>)}
        </div>
      </>}
    </>
  );
}
