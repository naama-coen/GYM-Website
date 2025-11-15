import React, { useState, useRef,useEffect } from "react";
import { useLocation } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import PaymentForm from "./PaymentForm";
import "../css/GymSubscription.css";
import SubscriberDet from "./SubscriberDet";
import { Helmet } from "react-helmet-async";

const stripePromise = loadStripe(
    "pk_test_51RacTM4hm0RXDWUqdCSw6piKnh6R1JlIVkmN4aq1Eiw8elnASEYRgRVvbyAUmJlvBY67IPd2tnOpCIQAPwaejSpx00LSCkT01I"
);

export default function GymSubscription() {
    const location = useLocation();
    const defaultType = location.state?.type || "monthly";
    const [isSubscriberDetFilled, setIsSubscriberDetFilled] = useState(false)
    const [subscriptionType, setSubscriptionType] = useState(defaultType);
    const [fName, setFName] = useState("");
    const [uName, setUName] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [healthForm, setHealthForm] = useState(null);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);


    return (
        <div>
            <Helmet>
                <title>יצירת מנוי | FitLine</title>
            </Helmet>
            <h2 className="subscription-title">הצטרפות למנוי חדר כושר</h2>
            {!isSubscriberDetFilled ? <SubscriberDet subscriptionType={subscriptionType} setSubscriptionType={setSubscriptionType} setIsSubscriberDetFilled={setIsSubscriberDetFilled}
                fName={fName} uName={uName} password={password} email={email} phone={phone}
                setFName={setFName} setUName={setUName} setPassword={setPassword}   setEmail={setEmail}  setPhone={setPhone} setHealthForm={setHealthForm} healthForm={healthForm}/>
                : <Elements stripe={stripePromise} >
                    <PaymentForm   subscriptionTypeD={subscriptionType} fName={fName} uName={uName} password={password} email={email} phone={phone} healthForm={healthForm}
                    setFName={setFName} setUName={setUName} setPassword={setPassword}   setEmail={setEmail}  setPhone={setPhone} setHealthForm={setHealthForm} />
                </Elements>}
        </div>
    );
}
