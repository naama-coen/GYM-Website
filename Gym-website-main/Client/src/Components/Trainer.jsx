import React, { useEffect, useState, useContext, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import useFetchAPI from "./useFetchAPI";
import { CurrentUserContext } from '../App';
import { validateAllFields } from '../Validations/userValidations';
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { Helmet } from "react-helmet-async";
import '../css/Trainer.css';

const API_URL = 'http://localhost:3000/';

export default function Trainer() {
    const { fetchData } = useFetchAPI();
    const [editing, setEditing] = useState(false);
    const [trainer, setTrainer] = useState(false);
    const [classes, setClasses] = useState([]);
    const location = useLocation();
    const { currentUser } = useContext(CurrentUserContext);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPage, setTotalPage] = useState(0);
    const [participants, setParticipants] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [errors, setErrors] = useState(null);
    const [nameError, setNameError] = useState('');
    const [userNameError, setUserNameError] = useState('');
    const [emailError, setEmailError] = useState('');
    const [phoneError, setPhoneError] = useState('');

    const ITEMS_PER_PAGE = 12;
    const listRef = useRef(null);

    useEffect(() => {
        const fetchAllData = async () => {
            try {
                setTrainer(currentUser);

                const classesData = await fetchData(
                    `${API_URL}classSessions/trainer/${currentUser.id}?limit=${ITEMS_PER_PAGE}&page=${currentPage}`,
                    "GET"
                );
                setClasses(classesData.classes);
                setTotalPage(Math.ceil(classesData.totalCount / ITEMS_PER_PAGE));
            } catch (error) {
                console.error("Error loading trainer data or classes:", error);
            }
        }
        fetchAllData();
    }, [currentUser, currentPage]);


    useEffect(() => {
        if (location.hash) {
            const id = location.hash.replace('#', '');
            const element = document.getElementById(id);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }, [location]);

    useEffect(() => {
        if (listRef.current) {
            listRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [currentPage]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setTrainer(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = async () => {
        try {
            validateAllFields(trainer.name, trainer.username, trainer.email, trainer.phone, null, true);
            await fetchData(`${API_URL}users/${currentUser.id}`, "PUT", trainer);
            setEditing(false);
            localStorage.setItem("currentUser", JSON.stringify(trainer));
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

    const handleViewParticipate = async (sessionId) => {
        try {
            const data = await fetchData(`${API_URL}sessionSeats/usersDet?sessionId=${sessionId}`)
            setParticipants(data);
            setShowModal(true);
            document.body.style.overflow = 'hidden';
        } catch (error) {
            console.error("Error view participate data:", error);
        }
    }

    const handleNext = () => {
        if (currentPage < totalPage) setCurrentPage(currentPage + 1);
    };

    const handlePrev = () => {
        if (currentPage > 1) setCurrentPage(currentPage - 1);
    };

    return (
        <>
            <Helmet>
                <title>מאמן | FitLine</title>
            </Helmet>
            <div className="trainer-dashboard">
                <p id="start"></p>
                <h2 id="profile" className='profile'>הפרופיל שלי:</h2>
                <div className="profile-section">
                    {editing ? (
                        <>
                            <input name="name" value={trainer.name || ""} onChange={handleChange} />
                            {nameError && <div className="field-error">{nameError}</div>}
                            <input name="username" value={trainer.username || ""} onChange={handleChange} />
                            {userNameError && <div className="field-error">{userNameError}</div>}
                            <input name="phone" value={trainer.phone || ""} onChange={handleChange} />
                            {phoneError && <div className="field-error">{phoneError}</div>}
                            <input name="email" value={trainer.email || ""} onChange={handleChange} />
                            {emailError && <div className="field-error">{emailError}</div>}
                            {errors && errors}
                            <button onClick={handleSave}>שמור</button>
                        </>
                    ) : (
                        <>
                            <p><strong>שם:</strong> {trainer.name}</p>
                            <p style={{ direction: "rtl" }}>
                                <strong>שם משתמש:</strong>
                                <span style={{ direction: "ltr" }}>{trainer.username}</span>
                            </p>
                            <p><strong>טלפון:</strong> {trainer.phone}</p>
                            <p><strong>אימייל:</strong> {trainer.email}</p>
                            <button onClick={() => setEditing(true)}>ערוך</button>
                        </>
                    )}
                </div>

                <h2 ref={listRef} id="upcomingCourses" className='upcomingCourses'>שיעורים של החודש הנוכחי:</h2>
                <div className="classes-list">
                    {classes.length === 0 && <p>אין שיעורים החודש.</p>}
                    {classes.map(cls => {
                        const isPast = new Date(cls.date_time) < new Date();

                        return (
                            <div key={cls.id} className={`class-card ${isPast ? 'past-class' : ''}`}>
                                {isPast && <div className="class-status-diagonal">התקיים</div>}
                                <p><strong>קורס:</strong> {cls.course_name}</p>
                                <p><strong>תאריך ושעה:</strong> {new Date(cls.date_time).toLocaleString('he-IL')}</p>
                                <p><strong>חדר:</strong> {cls.room_name}</p>
                                <p><strong>מקסימום משתתפים:</strong> {cls.total_seats}</p>
                                <p><strong>כמות משתתפים:</strong> {cls.occupied_seats}</p>
                                <button onClick={() => handleViewParticipate(cls.id)}>צפייה במשתתפים</button>
                            </div>
                        );
                    })}

                {showModal && (
                    <div className="modal-overlay">
                        <div className="modal-content">
                            <span className="modal-close" onClick={() => {
                                setShowModal(false);
                                document.body.style.overflow = 'auto';
                            }}>×</span>
                            <h3>משתתפים בשיעור:</h3>
                            <ul>
                                {participants? participants.map((p, i) => (
                                    <li key={i}>
                                        <strong>{i + 1}. {p.name}</strong> - {p.phone}
                                    </li>
                                )):<div>No participants found</div>}
                            </ul>
                        </div>
                    </div>
                )}

                </div>
                {totalPage > 1 && (
                    <div className="pagination_trainer">
                        <button onClick={handleNext} disabled={currentPage === totalPage}>
                            <FaArrowRight size={20} /> הבא
                        </button>
                        <span>עמוד {currentPage} מתוך {totalPage}</span>
                        <button onClick={handlePrev} disabled={currentPage === 1}>
                            הקודם <FaArrowLeft size={20} />
                        </button>
                    </div>
                )}
            </div>
        </>
    );
}