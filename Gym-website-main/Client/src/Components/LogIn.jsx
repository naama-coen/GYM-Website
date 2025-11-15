import '../css/Login.css';
import { Link, useNavigate } from "react-router-dom";
import { useContext, useState, useRef } from 'react';
import useFetchAPI from './useFetchAPI';
import { CurrentUserContext, TokenContext } from '../App'
import { validateAllFieldsLogin } from '../Validations/userValidations';

const API_URL = 'http://localhost:3000/users';

function Login({ opencloseLogin }) {
  const [error, setError] = useState('');
  const { fetchData } = useFetchAPI();
  const { setCurrentUser } = useContext(CurrentUserContext);
  const { setToken } = useContext(TokenContext);
  const navigate = useNavigate();
  const loginFormRef = useRef();
  const [usernameError, setUsernameError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const credentials = {
      username: loginFormRef.current.username.value,
      password: loginFormRef.current.password.value
    };

    try {
      validateAllFieldsLogin(credentials.username, credentials.password)
      const result = await fetchData(`${API_URL}/login`, "POST", credentials);
      setCurrentUser(result.user);
      setToken(result.token);
      localStorage.setItem('currentUser', JSON.stringify(result.user));
      localStorage.setItem('token', result.token);
      if (result.user.role === 'member')
        navigate(`/user/${result.user.id}`);
      else if (result.user.role === 'trainer') {
        navigate(`/trainer/${result.user.id}`);
      }
      else if (result.user.role === 'admin') {
        navigate(`/admin/${result.user.id}`);
      }
    } catch (error) {
      if (error.errors) {
        const messages = (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div><b>server error</b></div>
            {error.errors.map((err, index) => (
              <div key={index}>{err.msg}</div>
            ))}
          </div>)
        setError(messages);
      } else if (error.message) {
        setError(<div>{error.message}</div>)
      } else if (typeof error === 'object' && !error.errors) {
        setUsernameError(error.username || '');
        setPasswordError(error.password || '');
      } else {
        setError(<div>"שגיאה בהתחברות"</div>);
      }
    }
  };

  return (
    <>
      <div className="login-modal">
        <div className="login-modal-content">
          <button className="close-button" onClick={opencloseLogin}>✖</button>
          <form onSubmit={handleSubmit} ref={loginFormRef}>
            <div className="form-group">
              <label htmlFor="username">שם משתמש</label>
              <input type="text" id="username" name="username" />
              <div className="field-error">{usernameError}</div>
            </div>
            <div className="form-group">
              <label htmlFor="password">סיסמה</label>
              <input type="password" id="password" name="password" />
              <div className="field-error">{passwordError}</div>
            </div>
            {error && <div className="error-message">{error}</div>}
            <button className='button-login' type="submit">התחבר</button>
          </form>
        </div>
      </div>
    </>
  );
}

export default Login;
