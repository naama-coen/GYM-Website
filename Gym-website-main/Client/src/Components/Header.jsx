// import React, { useState, useRef, useEffect, useContext } from "react"
// import { NavLink, useNavigate, useLocation } from "react-router-dom"
// import logo from '../Img/logo.png'
// import phone from '../Img/phone-hanger.png';
// import '../css/Header.css'
// import Login from './Login';
// import { CurrentUserContext } from '../App';
// import useFetchAPI from './useFetchAPI';
// import { FaUserCircle } from "react-icons/fa";


// export default function Header() {
//     const [isLoginOpen, setIsLoginOpen] = useState(false);
//     const opencloseLogin = () => setIsLoginOpen(prev => !prev);
//     const { currentUser, setCurrentUser } = useContext(CurrentUserContext);
//     const [showUsername, setShowUsername] = useState(false);
//     const [shouldShowRenewButton, setShouldShowRenewButton] = useState(false);
//     const { fetchData } = useFetchAPI();
//     const navigate = useNavigate();
//     const loginRef = useRef();
//     const location = useLocation();

//     useEffect(() => {
//         const handleClickOutside = (event) => {
//             if (loginRef.current && !loginRef.current.contains(event.target)) {
//                 setIsLoginOpen(false);
//             }
//         };
//         document.addEventListener("mousedown", handleClickOutside);
//         return () => {
//             document.removeEventListener("mousedown", handleClickOutside);
//         };
//     }, []);

//     useEffect(() => {
//         const checkSubscriptionStatus = async () => {
//             if (!currentUser) {
//                 setShouldShowRenewButton(false);
//                 return;
//             } try {
//                 const subArr = await fetchData(`http://localhost:3000/subscriptions/user/${currentUser.id}`, 'GET');
//                 if (subArr && subArr.length) {
//                     const sub = subArr[0];
//                     const today = new Date();

//                     const expiredByEntries = typeof sub.entries_left === 'number' && sub.entries_left === 0;
//                     const expiredByDate = sub.end_date && new Date(sub.end_date) < today;
//                     const noSubscription = !subArr || subArr.length === 0;

//                     if (noSubscription || expiredByEntries || expiredByDate) {
//                         setShouldShowRenewButton(true);
//                     } else {
//                         setShouldShowRenewButton(false);
//                     }
//                 }
//             } catch (err) {
//                 console.error("שגיאה בבדיקת תוקף מנוי", err);
//             }
//         };

//         checkSubscriptionStatus();
//     }, [currentUser,location.pathname]);


//     const logout = () => {
//         localStorage.removeItem("currentUser");
//         localStorage.removeItem("token");
//         setCurrentUser(null);
//         navigate(`/`);
//     }

//     const handleUserClick = () => {
//         setShowUsername(prev => !prev);
//     };

//     return (
//         <header>
//             {currentUser ? (
//                 <>
//                     <div className="right-section">
//                         <img src={logo} alt="Logo" className="logo-img" />
//                         <div className="user-button" onClick={handleUserClick}>
//                             <FaUserCircle className="user-icon" />
//                             {showUsername && (
//                                 <div className="username-popup">
//                                     <div>שלום, {currentUser.username}</div>
//                                     <button
//                                         className="update-details-btn"
//                                         onClick={(e) => {
//                                             e.stopPropagation();
//                                             setShowUsername(false);
//                                             navigate(`/user/${currentUser.id}/subscriberDet`, {
//                                                 state: { mode: "update" },
//                                             });
//                                         }}
//                                     >
//                                         עדכון פרטים
//                                     </button>
//                                     {shouldShowRenewButton && (
//                                         <button
//                                             className="renew-subscription-btn"
//                                             onClick={(e) => {
//                                                 e.stopPropagation();
//                                                 setShowUsername(false);
//                                                 navigate(`/user/${currentUser.id}/SubscriptionRenewal`);
//                                             }}
//                                         >
//                                             רכישת מנוי
//                                         </button>
//                                     )}
//                                 </div>
//                             )}
//                         </div>
//                     </div>

//                     <nav className="host-nav">
//                         <NavLink to={`/user/${currentUser.id}/home`} end>ראשי</NavLink>
//                         <NavLink to={`/user/${currentUser.id}/home#about`}>אודות</NavLink>
//                         <NavLink to={`/user/${currentUser.id}/home#courses`}>שיעורי הסטודיו</NavLink>
//                         <NavLink to={`/user/${currentUser.id}/schedule-registration`}>הרשמה לשיעורים</NavLink>
//                         <NavLink to={`/user/${currentUser.id}/home#contact`}>יצירת קשר</NavLink>
//                         <div className="login-wrapper" >
//                             <span onClick={logout} className="login-button">התנתקות</span>
//                         </div>
//                     </nav>
//                 </>
//             ) : (
//                 <>
//                     <img src={logo} alt="Logo" />
//                     <nav className="host-nav">
//                         <NavLink to="/homePage" end>ראשי</NavLink>
//                         <NavLink to="/homePage#about">אודות</NavLink>
//                         <NavLink to="/homePage#courses">שיעורי הסטודיו</NavLink>
//                         <NavLink to="/homePage#membershipDet">רכישת מנוי</NavLink>
//                         <NavLink to="/homePage#contact">יצירת קשר</NavLink>

//                         <div className="login-wrapper" ref={loginRef}>
//                             <span onClick={() => setIsLoginOpen(prev => !prev)} className="login-button">התחברות</span>
//                             {isLoginOpen && (
//                                 <div className="login-popover">
//                                     <Login opencloseLogin={() => setIsLoginOpen(false)} />
//                                 </div>
//                             )}
//                         </div>
//                     </nav>

//                     <div className="phone-container">
//                         <img src={phone} alt="phone" className="phone-icon" />
//                         <p>02-6234181</p>
//                     </div>
//                 </>
//             )}

//             {currentUser && (
//                 <div className="phone-container">
//                     <img src={phone} alt="phone" className="phone-icon" />
//                     <p>02-6234181</p>
//                 </div>
//             )}
//         </header>
//     )
// }


import React, { useState, useRef, useEffect, useContext } from "react"
import { NavLink, useNavigate, useLocation } from "react-router-dom"
import logo from '../Img/logo.png'
import phone from '../Img/phone-hanger.png';
import '../css/Header.css'
import Login from './Login';
import { CurrentUserContext } from '../App';
import useFetchAPI from './useFetchAPI';
import { FaUserCircle } from "react-icons/fa";


export default function Header() {
    const [isLoginOpen, setIsLoginOpen] = useState(false);
    const opencloseLogin = () => setIsLoginOpen(prev => !prev);
    const { currentUser, setCurrentUser } = useContext(CurrentUserContext);
    const [showUsername, setShowUsername] = useState(false);
    const [shouldShowRenewButton, setShouldShowRenewButton] = useState(false);
    const { fetchData } = useFetchAPI();
    const navigate = useNavigate();
    const loginRef = useRef();
    const location = useLocation();

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (loginRef.current && !loginRef.current.contains(event.target)) {
                setIsLoginOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const logout = () => {
        localStorage.removeItem("currentUser");
        localStorage.removeItem("token");
        setCurrentUser(null);
        navigate(`/`);
    }

    const handleUserClick = () => {
        setShowUsername(prev => !prev);
    };


    console.log("header")

    return (
        <header>
            {!currentUser && (
                <>
                    <img src={logo} alt="Logo" />
                    <nav className="host-nav">
                        <NavLink to="/homePage" end>ראשי</NavLink>
                        <NavLink to="/homePage#about">אודות</NavLink>
                        <NavLink to="/homePage#courses">שיעורי הסטודיו</NavLink>
                        <NavLink to="/homePage#membershipDet">רכישת מנוי</NavLink>
                        <NavLink to="/homePage#contact">יצירת קשר</NavLink>

                        <div className="login-wrapper" ref={loginRef}>
                            <span onClick={() => setIsLoginOpen(prev => !prev)} className="login-button">התחברות</span>
                            {isLoginOpen && (
                                <div className="login-popover">
                                    <Login opencloseLogin={() => setIsLoginOpen(false)} />
                                </div>
                            )}
                        </div>
                    </nav>

                    <div className="phone-container">
                        <img src={phone} alt="phone" className="phone-icon" />
                        <p>02-6234181</p>
                    </div>
                </>)}
            {currentUser && currentUser.role === "admin" && (
                <div className="admin-container">
                    <div className="right-section">
                        <img src={logo} alt="Logo" className="logo-img" />
                    </div>

                    <nav className="host-nav-admin">
                        <NavLink to={`/admin/${currentUser.id}/home`} end>ראשי</NavLink>
                        <NavLink to={`/admin/${currentUser.id}/contactMessages`}>פניות מהאתר</NavLink>
                        <NavLink to={`/admin/${currentUser.id}/userManagement`}>ניהול משתמשים</NavLink>
                        <NavLink to={`/admin/${currentUser.id}/classTypes`}>סוגי שיעור</NavLink>
                        <NavLink to={`/admin/${currentUser.id}/classes`}>שיעורים</NavLink>
                        <NavLink to={`/admin/${currentUser.id}/payments`}>תשלומים</NavLink>
                        <span onClick={logout} className="login-button">התנתקות</span>
                    </nav>
                </div>
            )}

            {currentUser && currentUser.role === "trainer" && (
                <div className="trainer-container">
                    <div className="right-section">
                        <img src={logo} alt="Logo" className="logo-img" />
                    </div>

                    <nav className="host-nav-trainer">
                        <NavLink to={`/trainer/${currentUser.id}/home`} end>ראשי</NavLink>
                        <NavLink to={`/trainer/${currentUser.id}/home#profile`}>הפרופיל שלי</NavLink>
                        <NavLink to={`/trainer/${currentUser.id}/home#upcomingCourses`}>שיעורים קרובים</NavLink>
                        <span onClick={logout} className="login-button">התנתקות</span>
                    </nav>
                </div>
            )}


            {currentUser && currentUser.role === "member" && (
                <>
                    <div className="right-section">
                        <img src={logo} alt="Logo" className="logo-img" />
                        <div className="user-button" onClick={handleUserClick}>
                            <FaUserCircle className="user-icon" />
                            {showUsername && (
                                <div className="username-popup">
                                    <div>שלום, {currentUser.username}</div>
                                    <button
                                        className="update-details-btn"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setShowUsername(false);
                                            navigate(`/user/${currentUser.id}/subscriberDet`, {
                                                state: { mode: "update" },
                                            });
                                        }}
                                    >
                                        עדכון פרטים
                                    </button>
                                    {shouldShowRenewButton && (
                                        <button
                                            className="renew-subscription-btn"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setShowUsername(false);
                                                navigate(`/user/${currentUser.id}/SubscriptionRenewal`);
                                            }}
                                        >
                                            רכישת מנוי
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    <nav className="host-nav-member">
                        <NavLink to={`/user/${currentUser.id}/home`} end>ראשי</NavLink>
                        <NavLink to={`/user/${currentUser.id}/home#about`}>אודות</NavLink>
                        <NavLink to={`/user/${currentUser.id}/home#courses`}>שיעורי הסטודיו</NavLink>
                        <NavLink to={`/user/${currentUser.id}/schedule-registration`}>הרשמה לשיעורים</NavLink>
                        <NavLink to={`/user/${currentUser.id}/home#contact`}>יצירת קשר</NavLink>
                        <div className="login-wrapper" >
                            <span onClick={logout} className="login-button">התנתקות</span>
                        </div>
                    </nav>
                    <div className="phone-container">
                        <img src={phone} alt="phone" className="phone-icon" />
                        <p>02-6234181</p>
                    </div>
                </>
            )}
        </header >
    )
}
