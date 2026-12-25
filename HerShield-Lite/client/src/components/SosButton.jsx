import { useState } from 'react';
import api, { message, useFetch } from '../api';

const locate = () => new Promise((resolve) => {
  if (!navigator.geolocation) return resolve({});
  navigator.geolocation.getCurrentPosition(
    ({ coords }) => resolve({ latitude: coords.latitude, longitude: coords.longitude }),
    () => resolve({}),
    { timeout: 8000 });
});

// Adds India's country code to 10-digit numbers
const fullNumber = (phone) => {
  const digits = phone.replace(/\D/g, '').replace(/^0/, '');
  return digits.length === 10 ? `91${digits}` : digits;
};

export default function SosButton({ onSent }) {
  const { data: contacts, error } = useFetch('/contacts');
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');
  const [text, setText] = useState('');

  async function send() {
    if (!window.confirm('Send an SOS email to your trusted contacts?')) return;
    setBusy(true);
    setStatus('');
    const place = await locate();
    const map = place.latitude === undefined ? ''
      : ` My location: https://www.google.com/maps?q=${place.latitude},${place.longitude}`;
    setText(encodeURIComponent(`SOS! I need help. Please call me.${map}`));
    try {
      const { data } = await api.post('/alerts', place, { timeout: 30000 });
      const list = data.results.map((r) => `${r.name}: ${r.sent ? 'email sent' : 'email FAILED'}`).join(', ');
      setStatus(`Alert saved. ${list || 'No contacts added'}. You can also send WhatsApp below.`);
      onSent?.();
    } catch (e) {
      setStatus(`${message(e)} The email may not have been sent. Use WhatsApp below or call 112.`);
    }
    setBusy(false);
  }

  return (
    <div className="sos">
      <button onClick={send} disabled={busy}>{busy ? 'Sending…' : 'SOS'}</button>
      <p role="status">{status}</p>
      {text && (
        <div className="card">
          {error && <p className="error">Could not load your contacts.</p>}
          {contacts?.length === 0 && <p>Add a trusted contact first.</p>}
          {contacts?.map((c) => (
            <p key={c._id}>
              {c.name}:{' '}
              <a href={`https://wa.me/${fullNumber(c.phone)}?text=${text}`} target="_blank" rel="noreferrer">WhatsApp</a>
              {' | '}
              <a href={`sms:+${fullNumber(c.phone)}?body=${text}`}>SMS</a>
            </p>
          ))}
          <a href="tel:112">Call 112</a>
        </div>
      )}
    </div>
  );
}