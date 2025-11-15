import React, { useEffect, useState } from "react";
import useFetchAPI from './useFetchAPI';
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { User, Phone, CalendarDays, Check } from 'lucide-react';
import { Helmet } from "react-helmet-async";
import '../css/ContactMessagesAdmin.css'

const API_URL = 'http://localhost:3000/';

export default function ContactMessagesAdmin() {
    const { fetchData } = useFetchAPI();
    const [contactMessages, setContactMessages] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const messagesPerPage = 10;

    useEffect(() => {
        const loadMessages = async () => {
            try {
                const data = await fetchData(`${API_URL}contactRequests?page=${currentPage}&_limit=${messagesPerPage}`, "GET")
                setContactMessages(data.messages);
                setTotalPages(Math.ceil(data.totalCount / messagesPerPage));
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
        loadMessages();
    }, [currentPage])

    const handleTreated = async (id) => {
        try {
            await fetchData(`${API_URL}contactRequests/${id}`, "DELETE");
            const data = await fetchData(`${API_URL}contactRequests?page=${currentPage}&limit=${messagesPerPage}`, "GET");
            setContactMessages(data.messages);
            setTotalPages(Math.ceil(data.totalCount / messagesPerPage));

            if (data.messages.length === 0 && currentPage > 1) {
                setCurrentPage(currentPage - 1);
            }
        } catch (error) {
            console.log("Error deleting message:", error);
        };
    }

    const handlePrev = () => {
        if (currentPage > 1) setCurrentPage(currentPage - 1);
    };

    const handleNext = () => {
        if (currentPage < totalPages) setCurrentPage(currentPage + 1);
    };

    return (
        <>
            <Helmet>
                <title>מנהל | פניות מהאתר | FitLine</title>
            </Helmet>
            <div className="contact-messages-admin">
                <h1>רשימת פניות מהאתר:</h1>
                <div className="messages-container">
                    {contactMessages.map((msg) => (
                        <div key={msg.id} className="contact-message-card">
                            <p><User size={16} /> <strong>שם:</strong> {msg.full_name}</p>
                            <p><Phone size={16} /> <strong>פלאפון:</strong> {msg.phone_number}</p>
                            <p><CalendarDays size={16} /> <strong>תאריך:</strong> {new Date(msg.created_at).toLocaleString()}</p>
                            <p className="treated-button" onClick={() => handleTreated(msg.id)}>
                                <Check size={16} /> טופל
                            </p>
                        </div>
                    ))}
                </div>
                <div className="pagination_contact_request">
                    <button onClick={handleNext} disabled={currentPage === totalPages}>
                        <FaArrowRight size={20} /> הבא
                    </button>
                    <span>עמוד {currentPage} מתוך {totalPages}</span>
                    <button onClick={handlePrev} disabled={currentPage === 1}>
                        הקודם <FaArrowLeft size={20} />
                    </button>
                </div>
            </div>
        </>
    );

}