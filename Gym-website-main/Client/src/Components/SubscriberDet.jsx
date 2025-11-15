import React, { useState, useEffect, useContext, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../css/GymSubscription.css";
import { CurrentUserContext } from "../App";
import useFetchAPI from './useFetchAPI';
import { toast } from "react-toastify";
import { validateAllFields } from '../Validations/userValidations';
import { Helmet } from "react-helmet-async";
const API_URL = 'http://localhost:3000';


export default function SubscriberDet({ subscriptionType, setSubscriptionType, setIsSubscriberDetFilled, fName, uName, password, email, phone, setFName, setUName, setEmail, setPhone, setPassword, setHealthForm, healthForm }) {
    const location = useLocation();
    const navigate = useNavigate();
    const { fetchData } = useFetchAPI();
    const isUpdateMode = location.state?.mode === "update";
    const { currentUser, setCurrentUser } = useContext(CurrentUserContext);
    const [membershipTypes, setMembershipTypes] = useState([]);
    const [errors, setErrors] = useState('');
    const [fNameD, setFNameD] = useState(currentUser ? currentUser.name : null);
    const [uNameD, setUNameD] = useState(currentUser ? currentUser.username : null);
    const [emailD, setEmailD] = useState(currentUser ? currentUser.email : null);
    const [phoneD, setPhoneD] = useState(currentUser ? currentUser.phone : null);
    const [passwordD, setPasswordD] = useState(null);
    const [nameError, setNameError] = useState('');
    const [usernameError, setUsernameError] = useState('');
    const [emailError, setEmailError] = useState('');
    const [phoneError, setPhoneError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [agreeToRules, setAgreeToRules] = useState(false);
    const fileInputRef = useRef();

    useEffect(() => {
        const fetchMemberships = async () => {
            const memberships = await fetchData(`${API_URL}/memberships`, "GET");
            setMembershipTypes(memberships);
            const membership = memberships.find(m => m.name === subscriptionType);
            if (!isUpdateMode) setSubscriptionType(membership);
        }
        fetchMemberships();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (isUpdateMode) {
            try {
                validateAllFields(fNameD, uNameD, emailD, phoneD, null, isUpdateMode);
                const updateData = {
                    id: currentUser.id,
                    name: fNameD,
                    username: uNameD,
                    email: emailD,
                    phone: phoneD
                };
                if ((passwordD || '').trim()) {
                    updateData.password = passwordD;
                }
                await fetchData(`${API_URL}/users/${currentUser.id}`, "PUT", updateData);
                const newUser = { ...currentUser, ...updateData };
                setCurrentUser(newUser);
                localStorage.setItem('currentUser', JSON.stringify(newUser));
                navigate(`/user/${currentUser.id}`)
            }
            catch (error) {
                if (typeof error === 'object' && !error.errors) {
                    setNameError(error.name || '');
                    setUsernameError(error.username || '');
                    setEmailError(error.email || '');
                    setPhoneError(error.phone || '');
                    setPasswordError(error.password || '');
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
                    setErrors(<div>אירעה שגיאה כללית</div>);
                }
            }
        }
        else {

            try {
                validateAllFields(fName, uName, email, phone, password, isUpdateMode);
                if (!agreeToRules) {
                    toast.error("יש לאשר את התקנון לפני המשך הרישום.",
                        {
                            className: 'custom-toast',
                            bodyClassName: 'custom-toast-body',
                            progressClassName: 'custom-toast-progress',
                            autoClose: 4000,
                            hideProgressBar: true,
                            icon: false
                        });
                    return;
                }

                if (!healthForm) {
                    toast.error("נא להעלות טופס הצהרת בריאות.",
                        {
                            className: 'custom-toast',
                            bodyClassName: 'custom-toast-body',
                            progressClassName: 'custom-toast-progress',
                            autoClose: 4000,
                            hideProgressBar: true,
                            icon: false
                        });
                    return;
                }
                setIsSubscriberDetFilled(true)

            } catch (validationErrors) {
                setNameError(validationErrors.name || '');
                setUsernameError(validationErrors.username || '');
                setEmailError(validationErrors.email || '');
                setPhoneError(validationErrors.phone || '');
                setPasswordError(validationErrors.password || '');
            }

        }
    }

    return (
        <>
            <Helmet>
                <title>הרשמה | FitLine</title>
            </Helmet>
            <div className={isUpdateMode ? "form-wrapper-update" : "form-wrapper"}>
                <form id="gymSubscription" onSubmit={handleSubmit} className="gym-subscription scroll-anchor">
                    {!isUpdateMode && (
                        <div className="select-row-subscrip">
                            <label className="subscripLable">סוג המנוי:</label>
                            <select
                                id="membershipType"
                                value={subscriptionType?.id || ''}
                                onChange={(e) => {
                                    const selected = membershipTypes.find(m => m.id === parseInt(e.target.value));
                                    setSubscriptionType(selected);
                                }}
                            >
                                {membershipTypes.map((type) => (
                                    <option key={type.id} value={type.id}>
                                        {type.name} price: {type.price}
                                    </option>
                                ))}
                            </select>

                        </div>
                    )}


                    <div className="input-row-subscrip">
                        <input type="text" placeholder="שם מלא"
                            value={fNameD}
                            onChange={(e) => isUpdateMode ? setFNameD(e.target.value) : setFName(e.target.value)} />
                        {nameError && <div className="field-error">{nameError}</div>}

                        <input type="text" placeholder="שם משתמש"
                            value={uNameD}
                            onChange={(e) => isUpdateMode ? setUNameD(e.target.value) : setUName(e.target.value)} />
                        {usernameError && <div className="field-error">{usernameError}</div>}

                        {!isUpdateMode && (
                            <>
                                <input type="password" placeholder="סיסמה"
                                    onChange={(e) => setPassword(e.target.value)} />
                                {passwordError && <div className="field-error">{passwordError}</div>}
                            </>
                        )}

                        <input type="text" placeholder="כתובת אימייל"
                            value={emailD}
                            onChange={(e) => isUpdateMode ? setEmailD(e.target.value) : setEmail(e.target.value)} />
                        {emailError && <div className="field-error">{emailError}</div>}

                        <input type="tel" placeholder="מספר נייד"
                            value={phoneD}
                            onChange={(e) => isUpdateMode ? setPhoneD(e.target.value) : setPhone(e.target.value)} />
                        {phoneError && <div className="field-error">{phoneError}</div>}
                    </div>

                    {!isUpdateMode && <div className="checkbox-rules">
                        <input
                            type="checkbox"
                            id="agreeToRules"
                            checked={agreeToRules}
                            onChange={(e) => setAgreeToRules(e.target.checked)}
                        />
                        <label htmlFor="agreeToRules">
                            קראתי ואני מאשרת את <a href="/files/rules.pdf" download>התקנון</a>
                            ואת <a href="/files/health_form.docx" download>טופס הצהרת הבריאות</a>
                        </label>
                    </div>}

                    {!isUpdateMode && <div className="upload-health-form">
                        <label>העלאת טופס הצהרת בריאות חתום:</label>
                        <input
                            type="file"
                            accept=".pdf,.jpg,.png"
                            onChange={(e) => setHealthForm(e.target.files[0])}
                            ref={fileInputRef}
                        />
                    </div>}

                    {errors && errors}

                    <button type="submit" className="subscription-button">
                        {!isUpdateMode ? "מעבר לתשלום" : "אישור"}
                    </button>
                </form>
            </div>
        </>
    );

}