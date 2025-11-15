import React, { useRef, useEffect, useState } from "react";
import useFetchAPI from './useFetchAPI';
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { User, AtSign, Mail, Phone, Shield } from 'lucide-react';
import '../css/UsersManagmentAdmin.css';
import { validateAllFields } from '../Validations/userValidations';
import { Helmet } from "react-helmet-async";

const API_URL = 'http://localhost:3000';

export default function UsersManagmentAdmin() {
    const { fetchData } = useFetchAPI();
    const [usersList, setUsersList] = useState([]);
    const [usersPage, setUsersPage] = useState(1);
    const [usersTotalPages, setUsersTotalPages] = useState(1);
    const [agreeToRules, setAgreeToRules] = useState(false);
    const [HealthForm, setHealthForm] = useState([]);
    const [error, setError] = useState('');
    const [nameError, setNameError] = useState('');
    const [usernameError, setUsernameError] = useState('');
    const [emailError, setEmailError] = useState('');
    const [phoneError, setPhoneError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [roleFilter, setRoleFilter] = useState('all');
    const fileInputRef = useRef();
    const [newUser, setNewUser] = useState({ name: '', username: '', password: '', email: '', phone: '', role: 'member' });
    const usersPerPage = 8;

    useEffect(() => {
        const loadUsers = async () => {
            try {
                const data = await fetchData(`${API_URL}/users?page=${usersPage}&limit=${usersPerPage}`, "GET")
                setUsersList(data.users);
                setUsersTotalPages(Math.ceil(data.totalCount / usersPerPage));
            } catch (error) {
                console.log("Error fetching users list:", error);
            }
        }
        loadUsers();
    }, [usersPage])

    useEffect(() => {
        const loadUsers = async () => {
            try {
                let url = `${API_URL}/users?page=${usersPage}&limit=${usersPerPage}`;
                if (roleFilter !== 'all') {
                    url += `&role=${roleFilter}`;
                }
                const data = await fetchData(url, "GET");
                setUsersList(data.users);
                setUsersTotalPages(Math.ceil(data.totalCount / usersPerPage));
            } catch (error) {
                console.log("Error fetching users list:", error);
            }
        };
        loadUsers();
    }, [usersPage, roleFilter]);


    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewUser(prev => ({ ...prev, [name]: value }));
    };

    const showToastError = (message) => {
        toast.error(message, {
            className: 'custom-toast',
            bodyClassName: 'custom-toast-body',
            progressClassName: 'custom-toast-progress',
            autoClose: 4000,
            hideProgressBar: true,
            icon: false
        });
    };

    const handleAddUser = async () => {
        try {
            validateAllFields(newUser.name, newUser.username, newUser.email, newUser.phone, newUser.password);

            if (!agreeToRules) {
                showToastError("יש לאשר את התקנון לפני המשך הרישום.");
                return;
            }

            if (!HealthForm) {
                showToastError("נא להעלות טופס הצהרת בריאות.");
                return;
            }

            const formData = new FormData();
            formData.append("name", newUser.name);
            formData.append("username", newUser.username);
            formData.append("password", newUser.password);
            formData.append("email", newUser.email);
            formData.append("phone", newUser.phone);
            formData.append("role", newUser.role);
            formData.append("file", HealthForm);

            await fetchData(`${API_URL}/users/register`, "POST", formData, true);

            setNewUser({ name: '', username: '', email: '', phone: '', role: 'member', password: '' });
            fileInputRef.current.value = null;
            setHealthForm(null);

            const data = await fetchData(`${API_URL}/users?page=${usersPage}&limit=${usersPerPage}`, "GET");
            setUsersList(data.users);
            setUsersTotalPages(Math.ceil(data.totalCount / usersPerPage));

        } catch (error) {
            if (typeof error === 'object' && !Array.isArray(error)) {
                if (error.message) {
                    setError(<div className="field-error">{error.message}</div>);
                } else if (error.errors) {
                    const message = (
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <div><b>server error</b></div>
                            {error.errors.map((err, index) => (
                                <div key={index}>{err.msg}</div>
                            ))}
                        </div>
                    );
                    setError(message);
                } else {
                    setNameError(error.name || '');
                    setUsernameError(error.username || '');
                    setEmailError(error.email || '');
                    setPhoneError(error.phone || '');
                    setPasswordError(error.password || '');
                }
            } else {
                setError("אירעה שגיאה כללית");
            }
        }

    };

    const handlePrev = () => {
        if (usersPage > 1) setUsersPage(usersPage - 1);
    };

    const handleNext = () => {
        if (usersPage < usersTotalPages) setUsersPage(usersPage + 1);
    };

    return (
        <>
        <Helmet>
                <title>מנהל | משתמשים | FitLine</title>
            </Helmet>
        <div className="users-managment-admin">
            <div className="users-layout">
                <div className="add-user-form">
                    <h2>הוספת משתמש חדש</h2>
                    <input name="name" placeholder="שם" value={newUser.name} onChange={handleInputChange} />
                    {nameError && <div className="field-error">{nameError}</div>}
                    <input name="username" placeholder="שם משתמש" value={newUser.username} onChange={handleInputChange} />
                    {usernameError && <div className="field-error">{usernameError}</div>}
                    <input name="email" placeholder="אימייל" value={newUser.email} onChange={handleInputChange} />
                    {emailError && <div className="field-error">{emailError}</div>}
                    <input name="phone" placeholder="פלאפון" value={newUser.phone} onChange={handleInputChange} />
                    {phoneError && <div className="field-error">{phoneError}</div>}
                    <input name="password" placeholder="סיסמה" type="password" value={newUser.password} onChange={handleInputChange} />
                    {passwordError && <div className="field-error">{passwordError}</div>}
                    <select name="role" value={newUser.role} onChange={handleInputChange}>
                        <option value="member">מתאמן</option>
                        <option value="trainer">מאמן</option>
                        <option value="admin">מנהל</option>
                    </select>
                    <div className="checkbox-rules-admin">
                        <input
                            type="checkbox"
                            id="agreeToRules"
                            checked={agreeToRules}
                            onChange={(e) => setAgreeToRules(e.target.checked)}
                        />
                        <label htmlFor="agreeToRules">
                            <a href="/files/health_form.docx" download>טופס הצהרת הבריאות</a>
                        </label>
                    </div>
                    <div className="upload-health-form-admin">
                        <label>העלאת טופס הצהרת בריאות חתום:</label>
                        <input
                            type="file"
                            accept=".pdf,.jpg,.png"
                            onChange={(e) => setHealthForm(e.target.files[0])}
                            ref={fileInputRef}
                        />
                    </div>
                    {error && (typeof error === 'string' ? <div className="field-error">{error}</div> : error)}
                    <button onClick={handleAddUser}>הוסף משתמש</button>
                </div>

                <div className="filter-section">
                    <label htmlFor="roleFilter">סנן לפי תפקיד:</label>
                    <select
                        id="roleFilter"
                        value={roleFilter}
                        onChange={(e) => {
                            setRoleFilter(e.target.value);
                            setUsersPage(1); 
                        }}
                    >
                        <option value="all">הצג הכל</option>
                        <option value="admin">מנהל</option>
                        <option value="trainer">מאמן</option>
                        <option value="member">מתאמן</option>
                    </select>
                </div>


                <div className="users-section">
                    <h1>רשימת משתמשים:</h1>
                    <div className="users-container">
                        {usersList.map((user, index) => (
                            <div key={`${user.id}-${index}`} className="user-card">
                                <p><User size={16} /> <strong>שם:</strong> {user.name}</p>
                                <p><AtSign size={16} /> <strong>שם משתמש:</strong> {user.username}</p>
                                <p><Mail size={16} /> <strong>מייל:</strong> {user.email}</p>
                                <p><Phone size={16} /> <strong>פלאפון:</strong> {user.phone}</p>
                                <p><Shield size={16} /> <strong>תפקיד:</strong> {user.role}</p>
                                {user.health_form_path && (
                                    <a
                                        href={`${API_URL}${user.health_form_path}`}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        צפייה בטופס בריאות
                                    </a>
                                )}
                            </div>
                        ))}
                    </div>
                    <div className="pagination_users">
                        <button onClick={handleNext} disabled={usersPage === usersTotalPages}>
                            <FaArrowRight size={20} /> הבא
                        </button>
                        <span>עמוד {usersPage} מתוך {usersTotalPages}</span>
                        <button onClick={handlePrev} disabled={usersPage === 1}>
                            הקודם <FaArrowLeft size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </div >
        </>
    );
}