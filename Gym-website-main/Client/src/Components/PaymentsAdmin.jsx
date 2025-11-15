import React, { use, useEffect, useState } from "react";
import useFetchAPI from './useFetchAPI';
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { User, Mail, CreditCard, CalendarDays, CheckCircle, XCircle } from 'lucide-react';
import { Helmet } from "react-helmet-async";
import '../css/PaymentsAdmin.css';

const API_URL = 'http://localhost:3000/';

export default function PaymentsAdmin() {
    const { fetchData } = useFetchAPI();
    const [paymentsList, setPaymentsList] = useState([]);
    const [paymentsPage, setPaymentsPage] = useState(1);
    const [paymentsTotalPages, setPaymentsTotalPages] = useState(1);
    const paymentsPerPage = 10;

    useEffect(() => {
        const loadPayments = async () => {
            try {
                const data = await fetchData(`${API_URL}payments?page=${paymentsPage}&limit=${paymentsPerPage}`, "GET")
                setPaymentsList(data.payments);
                setPaymentsTotalPages(Math.ceil(data.totalCount / paymentsPerPage));
            } catch (error) {
                console.log("Error fetching patments list:", error);
            }
        }
        loadPayments();
    }, [paymentsPage])

    const handlePrev = () => {
        if (paymentsPage > 1) setPaymentsPage(paymentsPage - 1);
    };

    const handleNext = () => {
        if (paymentsPage < paymentsTotalPages) setPaymentsPage(paymentsPage + 1);
    };

    return (
        <>
            <Helmet>
                <title>מנהל | תשלומים | FitLine</title>
            </Helmet>
            <div className="payments-admin">
                <h1>רשימת תשלומים:</h1>
                <div className="payments-container">
                    {paymentsList.map((payment) => (
                        <div key={payment.id} className="payment-card">
                            <p><User size={16} /> <strong>שם:</strong> {payment.user_name}</p>
                            <p><Mail size={16} /> <strong>מייל:</strong> {payment.email}</p>
                            <p><CreditCard size={16} /> <strong>סכום:</strong> {payment.amount}₪</p>
                            <p><CalendarDays size={16} /> <strong>תאריך:</strong> {new Date(payment.created_at).toLocaleString()}</p>
                            <p>
                                {payment.status === "succeeded" ? (
                                    <CheckCircle size={16} color="green" />
                                ) : (
                                    <XCircle size={16} color="red" />
                                )}
                                <strong> סטטוס:</strong> {payment.status}
                            </p>
                        </div>
                    ))}
                </div>
                <div className="pagination_payments">
                    <button onClick={handleNext} disabled={paymentsPage === paymentsTotalPages}>
                        <FaArrowRight size={20} /> הבא
                    </button>
                    <span>עמוד {paymentsPage} מתוך {paymentsTotalPages}</span>
                    <button onClick={handlePrev} disabled={paymentsPage === 1}>
                        הקודם <FaArrowLeft size={20} />
                    </button>
                </div>
            </div>
        </>
    );
}