import React, { useRef, useState } from "react";
import useFetchAPI from './useFetchAPI';
import '../css/Contact.css';
import '../css/General.css';
import phone from '../Img/phone-hanger.png';
import { validateFullName, validatePhoneNumber, validateAllFields } from '../Validations/contactValidated.js';

const API_URL = 'http://localhost:3000/';

export default function Contact() {
    const { fetchData } = useFetchAPI();
    const nameRef = useRef();
    const phoneRef = useRef();
    const [showSuccess, setShowSuccess] = useState(false);
    const [error, setError] = useState('');
    const [nameError, setNameError] = useState(null);
    const [phoneError, setPhoneError] = useState(null);
    
    const handelAddContactReq = async () => {

        try {
            const fullName = nameRef.current.value;
            const phoneNumber = phoneRef.current.value;
            validateAllFields(fullName, phoneNumber);
            const newContactReq={
                fullName:fullName,
                phoneNumber:phoneNumber
            }
            await fetchData("http://localhost:3000/contactRequests", "POST", newContactReq);
            setShowSuccess(true);
            setError('');
            setNameError('');
            setPhoneError('');
            setTimeout(() => setShowSuccess(false), 2000);
            nameRef.current.value = "";
            phoneRef.current.value = "";
        }
        catch (error) {
            if (error.errors) {
                const messages = (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <div><b>server error</b></div>
                        {error.errors.map((err, index) => (
                            <div key={index}>{err.msg}</div>
                        ))}
                    </div>
                );
                setError(messages);
            } else if (typeof error === 'object' && !Array.isArray(error)) {
                setNameError(error.fullName || null);
                setPhoneError(error.phoneNumber || null);
            } else {
                setError(<div>אירעה שגיאה כללית</div>);
            }
        }
        finally
        {
           setError("");
        }
       
    };

    return (
        <div id="contact" className="contact scroll-anchor">
            <h2 className="contact-title">ליצירת קשר מלאו פרטים או התקשרו</h2>
            {showSuccess && (
                <div className="success-message">
                    נרשמת בהצלחה! נחזור אליך בהקדם האפשרי.
                </div>
            )}
            <div className="input-row">
                <div className="input-column">
                    <input type="text" placeholder="שם מלא" ref={nameRef} />
                    {nameError && <div className="field-error">{nameError}</div>}
                </div>
                <div className="input-column">
                    <input type="tel" placeholder="נייד*" ref={phoneRef} />
                    {phoneError && <div className="field-error">{phoneError}</div>}
                </div>
            </div>
            {error && <div className="error-message">{error}</div>}
            <button className="contact-button" onClick={handelAddContactReq}>צור קשר</button>
            <hr className="divider" />
            <div className="phone-infoC">
                <img src={phone} alt="phone" className="phone-iconC" />
                <h1>02-6234181</h1>
            </div>
        </div>
    );
}
