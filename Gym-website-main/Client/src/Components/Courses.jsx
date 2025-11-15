import React, { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CurrentUserContext } from '../App'
import useFetchAPI from './useFetchAPI';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import '../css/Courses.css';
import '../css/General.css'
const API_URL = 'http://localhost:3000';

export default function Courses() {
    const { fetchData } = useFetchAPI();
    const navigate = useNavigate();
    const { currentUser } = useContext(CurrentUserContext);
    const [showPopup, setShowPopup] = useState(false);
    const [courses, setCourses] = useState(null);

    useEffect(() => {
        document.body.style.overflow = showPopup ? 'hidden' : 'unset';

        const fetchCourses = async () => {
            try {
                const allCourses = await fetchData(`${API_URL}/courses`, "GET");
                const firstEight = allCourses.slice(0, 8);
                setCourses(firstEight);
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
        };

        fetchCourses();
    }, [showPopup]);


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

    const handleCourseClick = () => {
        if (currentUser) {
            navigate(`/user/${currentUser.id}/schedule-registration`);
        } else {
            setShowPopup(true);
        }
    };

    if (!courses) return (
        <div id="courses" className="courses-container scroll-anchor">
            <h1>שיעורי הסטודיו</h1>
            <div className="loading">טוען שיעורים...</div>
        </div>);

    return (
        <div id="courses" className="courses-container scroll-anchor">
            <h1>שיעורי הסטודיו</h1>
            <div className="courses-items-container">
                {courses.map((course, index) => (
                    <div className="course-item" key={index}>
                        <img src={`${API_URL}/uploads/${course.image_path}`} alt={course.name} />
                        <div className="course-label">{course.name}</div>
                        <div className="course-description">
                            {course.description.split('\n').map((line, idx) => (
                                <p key={idx}>{line}</p>
                            ))}
                            <button className="course-button" onClick={() => handleCourseClick()}>
                                לחץ כאן
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {showPopup && (
                <div className="popup-inline">
                    <div className="popup-box-inline">
                        <h2>היי! לפני שממשיכים</h2>
                        <p>כדי להירשם לשיעור, פשוט התחבר או רכוש מנוי פעיל</p>
                        <button className="popup-button-inline" onClick={() => setShowPopup(false)}>אישור</button>
                    </div>
                </div>
            )}
        </div>
    );
}

