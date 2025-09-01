'use client';

import SignUp from '../../components/auth/SignUp';
import Login from '../../components/auth/Login';

export default function AuthPage() {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-around' }}>
      <SignUp />
      <Login />
    </div>
  );
}
