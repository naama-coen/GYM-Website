import React, { useEffect, useState } from "react";
import useFetchAPI from "./useFetchAPI";
import { validateSessionFields } from '../Validations/classSessionValidated'
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { User, Phone, CalendarDays, Check } from 'lucide-react';
import { toast } from 'react-toastify';
import "../css/ClassesAdmin.css";
import { Helmet } from "react-helmet-async";

const API_URL = 'http://localhost:3000/';

export default function ClassesAdmin() {
    const { fetchData } = useFetchAPI();
    const [classesList, setClassesList] = useState([]);
    const [classesPage, setClassesPage] = useState(1);
    const [classesTotalPages, setClassesTotalPages] = useState(1);
    const [classType, setClassType] = useState("once");
    const [courses, setCourses] = useState([]);
    const [trainers, setTrainers] = useState([]);
    const [rooms, setRooms] = useState([]);
    const [error, setError] = useState(null);
    const [classIdError, setClassIdError] = useState(null);
    const [trainerIdError, setTrainerIdError] = useState(null);
    const [roomIdError, setRoomIdError] = useState(null);
    const [maxParticipantsError, setMaxParticipantsError] = useState(null);
    const [dateError, setDateError] = useState(null);
    const [dateTimeError, setDateTimeError] = useState(null);
    const [dayOfWeekError, setDayOfWeekError] = useState(null);
    const [trainerFilter, setTrainerFilter] = useState("");
    const [toggle, setToggle] = useState(true);
    const [viewMode, setViewMode] = useState("form");
    const classesPerPage = 8;

    const [formData, setFormData] = useState({
        classId: "",
        trainerId: "",
        roomId: "",
        max_participants: "",
        date: "",
        date_time: "",
        time: "",
        day_of_week: "",
    });

    useEffect(() => {
        if (viewMode === "list") {
            setClassesPage(1);
        }
    }, [viewMode]);

    const showErrorToast = (content, toastId = undefined, duration = 4000) => {
        toast.error(content, {
            toastId,
            className: 'custom-toast',
            bodyClassName: 'custom-toast-body',
            progressClassName: 'custom-toast-progress',
            autoClose: duration,
            hideProgressBar: true,
            icon: false
        });
    };

    useEffect(() => {
        const fetchAllData = async () => {
            try {
                const coursesData = await fetchData(`${API_URL}courses`, "GET");
                setCourses(coursesData);

                const trainersData = await fetchData(`${API_URL}users?role=trainer`, "GET");
                setTrainers(trainersData.users);

                const roomsData = await fetchData(`${API_URL}rooms`, "GET");
                setRooms(roomsData);
            } catch (error) {
                if (error.errors) {
                    const messages = (
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <div><b>server error</b></div>
                            {error.errors.map((err, index) => (
                                <div key={index}>{err.msg}</div>
                            ))}
                        </div>
                    );
                    showErrorToast(messages, 'server-errors', 6000);
                    return;
                } else if (error.message) {
                    showErrorToast(error.message, 'single-message');
                    return;
                } else {
                    showErrorToast("אירעה שגיאה כללית", 'general-error');
                    return;
                }
            }
        }
        fetchAllData();
    }, []);

    useEffect(() => {
        const loadClasses = async () => {
            try {
                let url = `${API_URL}classSessions?page=${classesPage}&limit=${classesPerPage}`;
                if (trainerFilter) {
                    url += `&trainerId=${trainerFilter}`;
                }
                const data = await fetchData(url, "GET");
                setClassesList(data.classes);
                setClassesTotalPages(Math.ceil(data.totalCount / classesPerPage));
            } catch (error) {
                if (error.errors) {
                    const messages = (
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <div><b>server error</b></div>
                            {error.errors.map((err, index) => (
                                <div key={index}>{err.msg}</div>
                            ))}
                        </div>
                    );
                    showErrorToast(messages, 'server-errors', 6000);
                    return;
                } else if (error.message) {
                    showErrorToast(error.message, 'single-message');
                    return;
                } else {
                    showErrorToast("אירעה שגיאה כללית", 'general-error');
                    return;
                }
            }
        }
        loadClasses();
    }, [classesPage, toggle, trainerFilter]);

    useEffect(() => {
        setClassIdError(null);
        setTrainerIdError(null);
        setRoomIdError(null);
        setMaxParticipantsError(null);
        setDateError(null);
        setDateTimeError(null);
        setDayOfWeekError(null);
    }, [classType])

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleAddRecurringClass = async () => {
        try {
            const isRecurring = true;
            validateSessionFields(formData.max_participants, formData.time, formData.classId, formData.trainerId, formData.roomId, formData.day_of_week, null, isRecurring)
            const recurringData = {
                ...formData,
                date_time: ""
            };
            await fetchData(`${API_URL}recurring`, 'POST', recurringData);
            setFormData({ classId: "", trainerId: "", roomId: "", max_participants: "", date: "", date_time: "", time: "", day_of_week: "", });
            setToggle(prev => !prev);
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
                    setMaxParticipantsError(error.max_participants || null);
                    setClassIdError(error.classId || null);
                    setTrainerIdError(error.trainerId || null);
                    setRoomIdError(error.roomId || null);
                    setDateTimeError(error.time || null);
                    setDayOfWeekError(error.day || null);
                }
            } else {
                setError("אירעה שגיאה כללית");
            }
        }
    }

    const handleAddSingleClass = async () => {
        try {
            const isRecurring = false;
            validateSessionFields(formData.max_participants,
                formData.time, formData.classId, formData.trainerId, formData.roomId, null, formData.date, isRecurring)

            const dateTimeCombined = `${formData.date}T${formData.time}`;
            const singleClassData = {
                ...formData,
                date_time: dateTimeCombined,
                day_of_week: "",
                time: ""
            };
            await fetchData(`${API_URL}classSessions`, 'POST', singleClassData);
            setError(null);
            setFormData({ classId: "", trainerId: "", roomId: "", max_participants: "", date: "", date_time: "", time: "", day_of_week: "", });
            setToggle(prev => !prev);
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
                    setMaxParticipantsError(error.max_participants || null);
                    setDateError(error.date || null);
                    setDateTimeError(error.time || null);
                    setClassIdError(error.classId || null);
                    setTrainerIdError(error.trainerId || null);
                    setRoomIdError(error.roomId || null);
                }
            } else {
                setError("אירעה שגיאה כללית");
            }
        }
    }

    const handleDelete = (classId) => {
        toast.info(
            <div className="confirm-toast-horizontal">
                <span>האם למחוק את השיעור?</span>
                <div className="confirm-toast-buttons">
                    <button className="yes-btn" onClick={() => confirmDelete(classId)}>כן</button>
                    <button className="no-btn" onClick={() => toast.dismiss()}>לא</button>
                </div>
            </div>,
            {
                position: "top-center",
                autoClose: false,
                closeOnClick: false,
                closeButton: false,
                className: "-classes-admin"
            }
        );
    };

    const confirmDelete = async (classId) => {
        toast.dismiss();
        try {
            await fetchData(`${API_URL}classSessions/${classId}`, 'DELETE');
            const data = await fetchData(
                `${API_URL}classSessions?page=${classesPage}&limit=${classesPerPage}`,
                "GET"
            );
            setClassesList(data.classes);
            setClassesTotalPages(Math.ceil(data.totalCount / classesPerPage));
            toast.success("השיעור נמחק", {
                className: "custom-toast-classes-admin custom-toast-success",
                position: "top-center",
                autoClose: 4000
            });
        } catch (error) {
            console.error("Error deleting lesson:", error);
            toast.error("שגיאה במחיקת השיעור", {
                className: "custom-toast-classes-admin custom-toast-error",
                position: "top-center",
                autoClose: 4000
            });
        }
    };

    const handleNext = () => {
        if (classesPage < classesTotalPages) setClassesPage(classesPage + 1);
    };

    const handlePrev = () => {
        if (classesPage > 1) setClassesPage(classesPage - 1);
    };

    return (
        <>
            <Helmet>
                <title>מנהל | שיעורים | FitLine</title>
            </Helmet>
            <div className="classes-admin">
                <div className="top-buttons">
                    <button className={viewMode === "form" ? "active" : ""} onClick={() => setViewMode("form")}>הוספת שיעור</button>
                    <button className={viewMode === "list" ? "active" : ""} onClick={() => setViewMode("list")}>שיעורים קיימים</button>
                </div>
                <div className="classes-layout">
                    {viewMode === "form" && (
                        <div className="add-class-form">
                            <h2>הוספת שיעור</h2>
                            <select value={classType} onChange={(e) => setClassType(e.target.value)}>
                                <option value="once">שיעור חד פעמי</option>
                                <option value="recurring">שיעור קבוע</option>
                            </select>

                            <select name="classId" value={formData.classId} onChange={handleChange}>
                                <option value="">בחר קורס</option>
                                {courses.map((c) => (
                                    <option key={c.id} value={c.id}>
                                        {c.name}
                                    </option>
                                ))}
                            </select>
                            {classIdError && <div className="field-error">{classIdError}</div>}

                            <select name="trainerId" value={formData.trainerId} onChange={handleChange}>
                                <option value="">בחר מאמן</option>
                                {trainers.map((t) => (
                                    <option key={t.id} value={t.id}>
                                        {t.name}
                                    </option>
                                ))}
                            </select>
                            {trainerIdError && <div className="field-error">{trainerIdError}</div>}

                            <select name="roomId" value={formData.roomId} onChange={handleChange}>
                                <option value="">בחר חדר</option>
                                {rooms.map((r) => (
                                    <option key={r.id} value={r.id}>
                                        {r.name}
                                    </option>
                                ))}
                            </select>
                            {roomIdError && <div className="field-error">{roomIdError}</div>}

                            <input
                                name="max_participants"
                                placeholder="כמות משתתפים"
                                value={formData.max_participants}
                                onChange={handleChange}
                                type="number"
                            />
                            {maxParticipantsError && <div className="field-error">{maxParticipantsError}</div>}

                            {classType === "once" ? (
                                <>
                                    <input
                                        name="date"
                                        type="date"
                                        value={formData.date}
                                        onChange={handleChange}
                                    />
                                    {dateError && <div className="field-error">{dateError}</div>}

                                </>
                            ) : (
                                <>
                                    <select name="day_of_week" value={formData.day_of_week} onChange={handleChange}>
                                        <option value="">בחר יום</option>
                                        <option value="Sunday">ראשון</option>
                                        <option value="Monday">שני</option>
                                        <option value="Tuesday">שלישי</option>
                                        <option value="Wednesday">רביעי</option>
                                        <option value="Thursday">חמישי</option>
                                        <option value="Friday">שישי</option>
                                    </select>
                                    {dayOfWeekError && <div className="field-error">{dayOfWeekError}</div>}
                                </>
                            )}
                            <input
                                name="time"
                                type="time"
                                value={formData.time}
                                onChange={handleChange}
                            />
                            {dateTimeError && <div className="field-error">{dateTimeError}</div>}

                            {error && <div className="error-message">{error}</div>}
                            <button onClick={() => classType === "once" ? handleAddSingleClass() : handleAddRecurringClass()}>
                                הוסף שיעור
                            </button>
                        </div>
                    )}

                    {viewMode === "list" && (
                        <>
                            <div className="filter-trainer">
                                <label htmlFor="trainerFilter">סנן לפי מאמן:</label>
                                <select
                                    id="trainerFilter"
                                    value={trainerFilter}
                                    onChange={(e) => {
                                        setTrainerFilter(e.target.value);
                                        setClassesPage(1);
                                    }}
                                >
                                    <option value="">הצג הכל</option>
                                    {trainers.map((t) => (
                                        <option key={t.id} value={t.id}>
                                            {t.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="classes-section">
                                <h1>רשימת שיעורים:</h1>
                                <div className="classes-container">
                                    {classesList.map((cls, idx) => (
                                        <div key={`${cls.id}-${idx}`} className="class-card">
                                            {cls.date_time && new Date(cls.date_time) < new Date() && (
                                                <div className="class-status">
                                                    התקיים
                                                </div>
                                            )}
                                            <p>
                                                <CalendarDays size={16} color="#d4af37" />
                                                <strong>{cls.date_time ? "תאריך" : "יום"}:</strong>{" "}
                                                {cls.date_time
                                                    ? new Date(cls.date_time).toLocaleString("he-IL", {
                                                        day: "2-digit",
                                                        month: "2-digit",
                                                        year: "numeric",
                                                        hour: "2-digit",
                                                        minute: "2-digit"
                                                    })
                                                    : cls.day_of_week}

                                            </p>

                                            <p>
                                                <User size={16} color="#d4af37" />
                                                <strong>מאמן:</strong> {cls.trainer_name}
                                            </p>
                                            <p>
                                                <Phone size={16} color="#d4af37" />
                                                <strong>חדר:</strong> {cls.room_name}
                                            </p>
                                            <p>
                                                <Check size={16} color="#d4af37" />
                                                <strong>מספר משתתפים:</strong> {cls.max_participants}
                                            </p>
                                            <p className="delete-button" onClick={() => handleDelete(cls.id)}>מחיקה</p>
                                        </div>
                                    ))}
                                </div>

                                <div className="pagination-classes">
                                    <button onClick={handleNext} disabled={classesPage === classesTotalPages}>
                                        <FaArrowRight size={20} /> הבא
                                    </button>
                                    <span>עמוד {classesPage} מתוך {classesTotalPages}</span>
                                    <button onClick={handlePrev} disabled={classesPage === 1}>
                                        הקודם <FaArrowLeft size={20} />
                                    </button>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </>
    );
}