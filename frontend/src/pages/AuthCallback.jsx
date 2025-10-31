import React, { useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';

const AuthCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const token = searchParams.get('token');
    if (token) {
      localStorage.setItem('devboard_token', token);
      navigate('/dashboard');
    } else {
      navigate('/login?error=token_missing');
    }
  }, [searchParams, navigate]);

  return <div>Loading...</div>;
};
export default AuthCallback;