// import React, { useState, useEffect, useContext } from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';
// import '../css/HomePage.css';
// import '../css/General.css';
// import gym1Img from '../Img/gym1.jpg';
// import gym2Img from '../Img/gym2.jpg';
// import gym3Img from '../Img/gym3.jpg';
// import gym4Img from '../Img/gym4.jpg';
// import gym5Img from '../Img/gym5.jpg';
// import place from '../Img/place.png';
// import Contact from './Contact';
// import About from './About';
// import MembershipDet from './MembershipDet';
// import Courses from './Courses';
// import { CurrentUserContext } from '../App'
// import useFetchAPI from './useFetchAPI';
// import { toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

// export default function HomePage() {
//     const { currentUser } = useContext(CurrentUserContext);
//     const { fetchData } = useFetchAPI();
//     const [message, setMessage] = useState('');
//     const navigate = useNavigate();
//     const [currentImage, setCurrentImage] = useState(0);
//     const [toastShown, setToastShown] = useState(false);

//     const images = [gym1Img, gym2Img, gym3Img, gym4Img, gym5Img];
//     const location = useLocation();

//     useEffect(() => {
//         const interval = setInterval(() => {
//             setCurrentImage((prevImage) => (prevImage + 1) % images.length);
//         }, 3000);

//         return () => clearInterval(interval);
//     }, []);

//     useEffect(() => {
//         const hash = location.hash;
//         const element = hash ? document.querySelector(hash) : document.querySelector('#start');
//         if (element) {
//             element.scrollIntoView({ behavior: 'smooth' });
//         }
//     }, [location]);

//     useEffect(() => {
//         if (!currentUser || toastShown) return;

//         const checkSubscription = async () => {
//             try {
//                 const subArr = await fetchData(
//                     `http://localhost:3000/subscriptions/user/${currentUser.id}`,
//                     "GET"
//                 );

//                 let subscriptionMessage = "";

//                 if (subArr && subArr.length) {
//                     const sub = subArr[0];

//                     if (typeof sub.entries_left === 'number') {
//                         if (sub.entries_left === 0) {
//                             subscriptionMessage =
//                                 "המנוי שלך פג תוקף (אזלו כל הכניסות). על-מנת להירשם לשיעורים עליך לחדש אותו.";
//                         } else if (sub.entries_left === 1) {
//                             subscriptionMessage =
//                                 "נותר לך שיעור אחד במנוי הכרטיסיה. שקול לחדש אותו.";
//                         }
//                     }

//                     if (sub.end_date) {
//                         const today = new Date();
//                         const endDate = new Date(sub.end_date);
//                         const diffDays = Math.ceil((endDate - today) / (1000 * 60 * 60 * 24));

//                         if (diffDays < 0) {
//                             subscriptionMessage =
//                                 "המנוי שלך פג תוקף. על-מנת להירשם לשיעורים עליך לחדש אותו.";
//                         } else if (diffDays <= 2) {
//                             subscriptionMessage =
//                                 `המנוי שלך עומד לפוג בעוד ${diffDays} יום${diffDays === 1 ? '' : 'ים'}.`;
//                         }
//                     }
//                 }
//                 else {
//                     subscriptionMessage = "אין לך מנוי פעיל. על-מנת להירשם לשיעורים עליך לרכוש או לחדש מנוי.";
//                 }
//                 const toastId = 'subscription-toast';
//                 if (subscriptionMessage && !toast.isActive(toastId)) {
//                     toast.warn(
//                         <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
//                             <div>{subscriptionMessage}</div>
//                             <button
//                                 className="renew-btn"
//                                 onClick={() => navigate(`/user/${currentUser.id}/SubscriptionRenewal`)}
//                             >
//                                 חידוש מנוי
//                             </button>
//                         </div>,
//                         {
//                             toastId,
//                             className: 'custom-toast',
//                             bodyClassName: 'custom-toast-body',
//                             autoClose: false,
//                             hideProgressBar: true,
//                             icon: false,
//                         }
//                     );
//                     setToastShown(true);
//                 }

//             } catch (err) {
//                 console.error("שגיאה בבדיקת מנוי:", err);
//             }
//         };

//         checkSubscription();
//     }, [currentUser, toastShown]);

//     return (
//         <div >
//             <div id='start' className="image-slider scroll-anchor">
//                 <img
//                     src={images[currentImage]}
//                     alt="slider"
//                     className="slider-img"
//                 />
//                 <div className="slider-text-container">
//                     <div className="slider-location">
//                         <img src={place} alt="place icon" className="place-icon" />
//                         קניון הדר
//                     </div>
//                     <div className="slider-subtitle">
//                         דף הבית &lt;&lt;
//                     </div>
//                 </div>
//             </div>
//             <div id='about' className="scroll-anchor"><About /></div>
//             <div id='courses' className="scroll-anchor"><Courses /></div>
//             {currentUser == null && <div id='membershipDet' className="scroll-anchor"><MembershipDet /></div>}
//             <div id='contact' className="scroll-anchor"><Contact /></div>
//         </div>
//     );
// }


import React, { useState, useEffect, useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../css/HomePage.css';
import '../css/General.css';
import gym1Img from '../Img/gym1.jpg';
import gym2Img from '../Img/gym2.jpg';
import gym3Img from '../Img/gym3.jpg';
import gym4Img from '../Img/gym4.jpg';
import gym5Img from '../Img/gym5.jpg';
import place from '../Img/place.png';
import Contact from './Contact';
import About from './About';
import MembershipDet from './MembershipDet';
import Courses from './Courses';
import { CurrentUserContext } from '../App'
import useFetchAPI from './useFetchAPI';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Helmet } from "react-helmet-async";

export default function HomePage() {
    const { currentUser } = useContext(CurrentUserContext);
    const { fetchData } = useFetchAPI();
    const [message, setMessage] = useState('');
    const navigate = useNavigate();
    const [currentImage, setCurrentImage] = useState(0);
    const [toastShown, setToastShown] = useState(false);

    const images = [gym1Img, gym2Img, gym3Img, gym4Img, gym5Img];
    const location = useLocation();

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImage((prevImage) => (prevImage + 1) % images.length);
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const hash = location.hash;
        const element = hash ? document.querySelector(hash) : document.querySelector('#start');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    }, [location]);

    useEffect(() => {
        if (!currentUser || currentUser.role == "admin" || currentUser.role == "trainer" || toastShown) return;

        const checkSubscription = async () => {
            try {
                const subArr = await fetchData(
                    `http://localhost:3000/subscriptions/user`,
                    "GET"
                );

                let subscriptionMessage = "";

                if (subArr && subArr.length) {
                    const sub = subArr[0];

                    if (typeof sub.entries_left === 'number') {
                        if (sub.entries_left === 0) {
                            subscriptionMessage =
                                "המנוי שלך פג תוקף (אזלו כל הכניסות). על-מנת להירשם לשיעורים עליך לחדש אותו.";
                        } else if (sub.entries_left === 1) {
                            subscriptionMessage =
                                "נותר לך שיעור אחד במנוי הכרטיסיה. שקול לחדש אותו.";
                        }
                    }

                    if (sub.end_date) {
                        const today = new Date();
                        const endDate = new Date(sub.end_date);
                        const diffDays = Math.ceil((endDate - today) / (1000 * 60 * 60 * 24));

                        if (diffDays < 0) {
                            subscriptionMessage =
                                "המנוי שלך פג תוקף. על-מנת להירשם לשיעורים עליך לחדש אותו.";
                        } else if (diffDays <= 2) {
                            subscriptionMessage =
                                `המנוי שלך עומד לפוג בעוד ${diffDays} יום${diffDays === 1 ? '' : 'ים'}.`;
                        }
                    }
                }
                else {
                    subscriptionMessage = "אין לך מנוי פעיל. על-מנת להירשם לשיעורים עליך לרכוש או לחדש מנוי.";
                }

                const toastId = 'subscription-toast';
                if (subscriptionMessage && !toast.isActive(toastId)) {
                    toast.warn(
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <div>{subscriptionMessage}</div>
                            <button
                                className="renew-btn"
                                onClick={() => navigate(`/user/${currentUser.id}/SubscriptionRenewal`)}
                            >
                                חידוש מנוי
                            </button>
                        </div>,
                        {
                            toastId,
                            className: 'custom-toast',
                            bodyClassName: 'custom-toast-body',
                            autoClose: 4000,
                            hideProgressBar: true,
                            icon: false,
                        }
                    );
                    setToastShown(true);
                }

            } catch (err) {
                console.error("שגיאה בבדיקת מנוי:", err);
            }
        };

        checkSubscription();
    }, [currentUser, toastShown]);

    return (
        <div >
            <Helmet>
                <title>דף הבית | FitLine</title>
            </Helmet>
            <div id='start' className="image-slider scroll-anchor">
                <img
                    src={images[currentImage]}
                    alt="slider"
                    className="slider-img"
                />
                <div className="slider-text-container">
                    <div className="slider-location">
                        <img src={place} alt="place icon" className="place-icon" />
                        קניון הדר
                    </div>
                    <div className="slider-subtitle">
                        דף הבית &lt;&lt;
                    </div>
                </div>
            </div>
            <div id='about' className="scroll-anchor"><About /></div>
            <div id='courses' className="scroll-anchor"><Courses /></div>
            {currentUser == null && <div id='membershipDet' className="scroll-anchor"><MembershipDet /></div>}
            <div id='contact' className="scroll-anchor"><Contact /></div>
        </div>
    );
}