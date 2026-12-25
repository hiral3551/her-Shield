import { useEffect, useState } from 'react';
import api, { message, useFetch } from '../api';
import SosButton from '../components/SosButton';

export default function CheckIn() {
  const { data, error, reload } = useFetch('/safety/active');
  const [left, setLeft] = useState(null);
  const [missed, setMissed] = useState(false);
  const [note, setNote] = useState('');
  const session = data?.session;

  useEffect(() => {
    if (!session) return setLeft(null);
    const deadline = Date.now() + session.remainingMs;
    let timer;
    const tick = () => {
      const ms = Math.max(0, deadline - Date.now());
      setLeft(ms);
      if (ms > 0) return;
      clearInterval(timer);
      api.put(`/safety/${session._id}/missed`)
        .then(() => setMissed(true))
        .catch((e) => setNote(message(e)))
        .finally(reload);
    };
    timer = setInterval(tick, 500);
    tick();
    return () => clearInterval(timer);
  }, [session, reload]);

  async function act(request, text) {
    try { await request(); setMissed(false); setNote(text); }
    catch (e) { setNote(message(e)); }
    reload();
  }
  const clock = (ms) => new Date(Math.ceil(ms / 1000) * 1000).toISOString().slice(14, 19);
  return (
    <>
      <h1>Safety check-in</h1>
      {error && <p className="error">{error}</p>}
      {missed && <div className="card warning"><h3>Check-in missed</h3><p>If you need help, record an SOS alert and call 112.</p><SosButton /></div>}
      <div className="card center">
        {!data ? <p>Loading…</p> : session ? <>
          <div className="timer">{left === null ? '' : clock(left)}</div>
          <button onClick={() => act(() => api.put(`/safety/${session._id}/complete`), 'Check-in completed.')}>I'm Safe</button>
        </> : <>
          <p>Choose how long to check in after. The countdown needs this page open.</p>
          {[5, 10, 15].map((d) => <button key={d} onClick={() => act(() => api.post('/safety/start', { duration: d }), '')}>{d} minutes</button>)}
        </>}
        <p role="status">{note}</p>
      </div>
    </>
  );
}
