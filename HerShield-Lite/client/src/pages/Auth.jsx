import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api, { message } from '../api';

function PasswordInput(props) {
  const [show, setShow] = useState(false);
  return (
    <div className="password">
      <input {...props} type={show ? 'text' : 'password'} required />
      <button type="button" onClick={() => setShow(!show)}
        aria-label={show ? 'Hide password' : 'Show password'}>
        {show ? '🙈' : '👁️'}
      </button>
    </div>
  );
}

export default function Auth({ register }) {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    const form = Object.fromEntries(new FormData(e.target));
    if (register && form.password !== form.confirm) return setError('Passwords do not match');
    setBusy(true);
    try {
      const { data } = await api.post(`/auth/${register ? 'register' : 'login'}`, form);
      localStorage.setItem('token', data.token);
      navigate('/');
    } catch (err) {
      setError(message(err));
      setBusy(false);
    }
  }

  return (
    <div className="auth">
      <form className="card" onSubmit={submit}>
        <h1>🛡️ HerShield Lite</h1>
        <p>Your safety, just one step away.</p>
        {register && <input name="name" placeholder="Full name" required />}
        <input name="email" type="email" placeholder="Email" required />
        <PasswordInput name="password" placeholder="Password" minLength={register ? 8 : 1} />
        {register && <PasswordInput name="confirm" placeholder="Confirm password" />}
        {error && <p className="error">{error}</p>}
        <button disabled={busy}>{register ? 'Create account' : 'Log in'}</button>
        <Link to={register ? '/login' : '/register'}>
          {register ? 'I already have an account' : 'Create an account'}
        </Link>
      </form>
    </div>
  );
}