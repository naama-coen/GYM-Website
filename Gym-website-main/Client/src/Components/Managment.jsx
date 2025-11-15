import { useEffect, useState, useContext } from "react";
import CountUp from "react-countup";
import useFetchAPI from "./useFetchAPI";
import { CurrentUserContext } from "../App";
import { FaUserTie, FaUsers, FaChalkboardTeacher, FaEnvelopeOpenText } from "react-icons/fa";
import { validateAllFields } from '../Validations/userValidations';
import { Helmet } from "react-helmet-async";
import '../css/Managment.css';

const API_URL = 'http://localhost:3000/';

export default function Managment() {
    const { fetchData } = useFetchAPI();
    const { currentUser } = useContext(CurrentUserContext);

    const [trainers, setTrainers] = useState(0);
    const [members, setMembers] = useState(0);
    const [classTypes, setClassTypes] = useState(0);
    const [websiteInquiries, setWebsiteInquiries] = useState(0);
    const [animateIndex, setAnimateIndex] = useState(null);
    const [manager, setManager] = useState({});
    const [editing, setEditing] = useState(false);
    const [errors, setErrors] = useState(null);
    const [nameError, setNameError] = useState('');
    const [userNameError, setUserNameError] = useState('');
    const [emailError, setEmailError] = useState('');
    const [phoneError, setPhoneError] = useState('');

    useEffect(() => {
        const fetchAllData = async () => {
            try {
                const trainerData = await fetchData(`${API_URL}users?role=trainer`, "GET");
                setTrainers(trainerData.users && trainerData.users.length > 0 ? trainerData.totalCount : 0);

                const memberData = await fetchData(`${API_URL}users?role=member`, "GET");
                setMembers(memberData.users && memberData.users.length > 0 ? memberData.totalCount : 0);

                const classTypeData = await fetchData(`${API_URL}courses`, "GET");
                setClassTypes(classTypeData.length > 0 ? classTypeData[0].totalCount : 0);

                const websiteInquiriesData = await fetchData(`${API_URL}contactRequests`, "GET");
                setWebsiteInquiries(websiteInquiriesData.totalCount || 0);
                setManager(currentUser);
            } catch (error) {
                console.error("Error loading initial data:", error);
            }
        }
        fetchAllData();
    }, [currentUser]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setManager((prev) => ({ ...prev, [name]: value }));
    };

    const handleSave = async () => {
        try {
            validateAllFields(manager.name, manager.username, manager.email, manager.phone, null, true);
            await fetchData(`${API_URL}users/${currentUser.id}`, "PUT", manager);
            localStorage.setItem("currentUser", JSON.stringify(manager));
            setEditing(false);
        } catch (error) {
            if (typeof error === 'object' && !error.errors) {
                setNameError(error.name || '');
                setUserNameError(error.username || '');
                setEmailError(error.email || '');
                setPhoneError(error.phone || '');
            }
            else if (error.errors) {
                const messages = (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <div><b>server error</b></div>
                        {error.errors.map((err, index) => (
                            <div key={index}>{err.msg}</div>
                        ))}
                    </div>)
                setErrors(messages);
            } else {
                setErrors(<div>"אירעה שגיאה כללית"</div>);
            }
        }
    };

    const stats = [
        { label: "מאמנים", value: trainers, icon: <FaUserTie size={48} color="#e53935" /> },
        { label: "מתאמנים", value: members, icon: <FaUsers size={48} color="#1e88e5" /> },
        { label: "סוגי שיעורים", value: classTypes, icon: <FaChalkboardTeacher size={48} color="#43a047" /> },
        { label: "פניות מהאתר", value: websiteInquiries, icon: <FaEnvelopeOpenText size={48} color="#ff9800" /> },
    ];

    return (
        <>
            <Helmet>
                <title>מנהל | FitLine</title>
            </Helmet>
            <p className="welcome-text">
                <span className="main-line">מערכת הניהול המרכזית</span>
                <br />
                <span className="sub-line">
                    כאן תוכלו לקבל תמונת מצב מלאה ומעודכנת על כל ההיבטים החשובים – מאמנים מתאמנים
                    <br />
                    סוגי שיעורים ופניות מהאתר
                    <br />
                    כל המידע במקום אחד בצורה ברורה ונוחה
                    <br />
                    כדי לאפשר לכם לנהל את המערכת בקלות וביעילות
                </span>
            </p>

            <div className="manager-profile">
                <h3 dir="rtl">הפרופיל שלי:</h3>
                {editing ? (
                    <>
                        <input name="name" value={manager.name || ""} onChange={handleChange} />
                        {nameError && <div className="field-error">{nameError}</div>}
                        <input name="username" value={manager.username || ""} onChange={handleChange} />
                        {userNameError && <div className="field-error">{userNameError}</div>}
                        <input name="phone" value={manager.phone || ""} onChange={handleChange} />
                        {phoneError && <div className="field-error">{phoneError}</div>}
                        <input name="email" value={manager.email || ""} onChange={handleChange} />
                        {emailError && <div className="field-error">{emailError}</div>}
                        {errors && errors}
                        <button onClick={handleSave}>שמור</button>
                    </>
                ) : (
                    <>
                        <p><strong>שם:</strong> {manager.name}</p>
                        <p style={{ direction: "rtl" }}>
                            <strong>שם משתמש:</strong>
                            <span style={{ direction: "ltr" }}>{manager.username}</span>
                        </p>
                        <p><strong>טלפון:</strong> {manager.phone}</p>
                        <p style={{ direction: "rtl" }}>
                            <strong>אימייל:</strong>
                            <span style={{ direction: "ltr" }}>{manager.email}</span>
                        </p>
                        <button onClick={() => setEditing(true)}>ערוך</button>
                    </>
                )}
            </div>

            <div className="managment-container">
                {stats.map((stat, idx) => (
                    <div
                        key={idx}
                        className="stat-card"
                        onMouseEnter={() => setAnimateIndex(idx)}
                        onMouseLeave={() => setAnimateIndex(null)}
                    >
                        <div className="stat-number">
                            {animateIndex === idx ? (
                                <CountUp end={stat.value} duration={1.5} redraw={true} />
                            ) : (
                                stat.value
                            )}
                        </div>
                        <div className="stat-icon">{stat.icon}</div>
                        <div className="stat-label">{stat.label}</div>
                    </div>
                ))}
            </div>
        </>
    );
}
