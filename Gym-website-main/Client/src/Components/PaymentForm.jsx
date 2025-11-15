import React, { useContext, useState, useEffect } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { CardNumberElement, CardExpiryElement, CardCvcElement, useStripe, useElements } from '@stripe/react-stripe-js';
import axios from 'axios';
import useFetchAPI from './useFetchAPI';
import { CurrentUserContext, TokenContext } from '../App'
import '../css/PaymentForm.css';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Helmet } from "react-helmet-async";
const API_URL = 'http://localhost:3000';


export default function PaymentForm({ subscriptionTypeD, fName, password, uName, email, phone, healthForm, setFName, setUName, setEmail, setPhone, setPassword, setHealthForm }) {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const { currentUser, setCurrentUser } = useContext(CurrentUserContext);
  const [subscriptionType, setSubscriptionType] = useState(subscriptionTypeD ? subscriptionTypeD : null);
  const [membershipTypes, setMembershipTypes] = useState([]);
  const { setToken } = useContext(TokenContext);
  const { fetchData } = useFetchAPI();
  const [subscription, setSubscription] = useState(null);
  const [endDate, setEndDate] = useState(new Date());

  useEffect(() => {
    if (isRenewal) {
      const fetchSubscription = async () => {
        const res = await fetchData(`${API_URL}/subscriptions/user`, 'GET');
        setSubscription(res[0]);
        setEndDate(truncateTime(new Date(res[0].end_date)));
        const memberships = await fetchData(`${API_URL}/memberships`, "GET");
        setMembershipTypes(memberships);
        const membership = memberships.find(m => m.name === "Yearly");
        setSubscriptionType(membership);
      };
      fetchSubscription();
    }
    else {
      setSubscriptionType(subscriptionTypeD);
    }
  }, []);
  const isRenewal = currentUser ? true : false;

  const truncateTime = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const today = truncateTime(new Date());

  const getAmount = (type) => {
    switch (type) {
      case "monthly": return 20000;
      case "yearly": return 240000;
      case "card": return 18000;
      default: return 20000;
    }
  };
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

  const addUser = async () => {
    try {
      const formData = new FormData();
      formData.append("name", fName);
      formData.append("username", uName);
      formData.append("password", password);
      formData.append("email", email);
      formData.append("phone", phone);
      formData.append("role", "member");
      formData.append("file", healthForm);

      const userRes = await fetchData(`${API_URL}/users/register`, "POST", formData, true);

      setCurrentUser(userRes.user);
      setToken(userRes.token);
      localStorage.setItem('token', userRes.token);
      localStorage.setItem('currentUser', JSON.stringify(userRes.user));

      return userRes;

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

  const handleSubmit = async (e) => {
    e.preventDefault();

    const user = isRenewal ? { userId: currentUser.id } : await addUser();
    if (!user) {
      return;
    }
    const card = elements.getElement(CardNumberElement);
    const amount = Number(subscriptionType.price) * 100;
    const paymentIntentData = await fetchData(`${API_URL}/create-payment-intent`, "POST", { amount });

    const result = await stripe.confirmCardPayment(paymentIntentData.clientSecret, {
      payment_method: { card: card },
    });

    if (result.error) {
      toast.error(result.error.message, {
        className: 'custom-toast',
        bodyClassName: 'custom-toast-body',
        progressClassName: 'custom-toast-progress',
        autoClose: 4000,
        hideProgressBar: true,
        icon: false
      });
    } else if (result.paymentIntent.status === "succeeded") {
      try {
        toast.success("התשלום בוצע בהצלחה", {
          className: 'custom-toast',
          bodyClassName: 'custom-toast-body',
          progressClassName: 'custom-toast-progress',
          autoClose: 1500,
          hideProgressBar: true,
          icon: false
        });

        const newPayment = {
          amount: Number(subscriptionType.price),
          payment_intent_id: result.paymentIntent.id,
          status: result.paymentIntent.status,
        };

        await fetchData(`${API_URL}/payments`, "POST", newPayment);

        const formatDate = (date) => {
          const year = date.getFullYear();
          const month = String(date.getMonth() + 1).padStart(2, '0');
          const day = String(date.getDate()).padStart(2, '0');
          return `${year}-${month}-${day}`;
        };

        let newSubscriptions;

        if (subscriptionType.duration_months) {
          const baseDate = isRenewal && endDate >= today ? new Date(endDate) : new Date(today);
          const end = new Date(baseDate);
          end.setMonth(end.getMonth() + subscriptionType.duration_months);

          newSubscriptions = {
            membership_name: subscriptionType.name,
            start_date: formatDate(baseDate),
            end_date: formatDate(end),
            entries_left: null
          };
        } else if (subscriptionType.entry_limit) {

          newSubscriptions = {
            membership_name: subscriptionType.name,
            start_date: formatDate(today),
            end_date: null,
            entries_left: subscriptionType.entry_limit
          };
        } else {
          throw new Error("סוג מנוי לא מזוהה – חסרים duration או entry_limit");
        }

        if (isRenewal) {
          await fetchData(`${API_URL}/subscriptions/${user.userId}`, "PUT", newSubscriptions);
        }
        else {
          await fetchData(`${API_URL}/subscriptions`, "POST", newSubscriptions);
        }
        setTimeout(() => {
          navigate(`/user/${user.userId}`);
        }, 2000);
      } catch (error) {
        console.log(error);
      } finally {
        if (!isRenewal) {
          setFName("");
          setUName("");
          setPassword("");
          setPhone("");
          setEmail("");
        }
      }
    }
  };

  return (
    <>
      <Helmet>
        <title>תשלום | FitLine</title>
      </Helmet>
      <div className="fitline-payment-container">
        <h2 className="fitline-payment-title">פרטי תשלום</h2>
        <form onSubmit={handleSubmit} className="fitline-payment-form">
          {currentUser && (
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
          <div className="fitline-input-group">
            <label className="fitline-label">מספר כרטיס</label>
            <CardNumberElement className="fitline-card-number" options={{ disableLink: true }} />
          </div>
          <div className="fitline-input-group">
            <label className="fitline-label">תוקף</label>
            <CardExpiryElement className="fitline-card-expiry" />
          </div>
          <div className="fitline-input-group">
            <label className="fitline-label">קוד אבטחה (CVC)</label>
            <CardCvcElement className="fitline-card-cvc" />
          </div>
          <button type="submit" className="fitline-submit-button" disabled={!stripe}>שלם עכשיו</button>
        </form>
      </div>
    </>
  );
}
