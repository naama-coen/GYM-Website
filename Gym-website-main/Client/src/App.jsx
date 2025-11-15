import { useState, createContext, useEffect } from 'react'
import './App.css'
import Layout from './components/Layout'
import LayoutTrainer from './components/LayoutTrainer'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './Components/HomePage';
import GymSubscription from './Components/GymSubscription';
import SubscriberDet from './Components/SubscriberDet';
import Trainer from './Components/Trainer';
import Page404 from './Components/Page404';
import ScheduleRegistration from './Components/ScheduleRegistration';
import EnrollInLesson from './Components/EnrollInLesson';
import { toast } from 'react-toastify';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import PaymentForm from './Components/PaymentForm';
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import LayoutActive from './Components/LayoutActive';
import ProtectedRoute from './Components/ProtectedRoute'
import LayoutManagment from './Components/LayoutManagment';
import Managment from './Components/Managment';
import ContactMessagesAdmin from './Components/ContactMessagesAdmin';
import UsersManagmentAdmin from './Components/UsersManagmentAdmin';
import ClassTypesAdmin from './Components/ClassTypesAdmin';
import ClassesAdmin from './Components/ClassesAdmin';
import PaymentsAdmin from './Components/PaymentsAdmin';
export const CurrentUserContext = createContext(null);
export const TokenContext = createContext(null);

const stripePromise = loadStripe(
  "pk_test_51RacTM4hm0RXDWUqdCSw6piKnh6R1JlIVkmN4aq1Eiw8elnASEYRgRVvbyAUmJlvBY67IPd2tnOpCIQAPwaejSpx00LSCkT01I"
);

function App() {
  const [currentUser, setCurrentUser] = useState(JSON.parse(localStorage.getItem("currentUser")));
  const [token, setToken] = useState(localStorage.getItem("token"));



  return (
    <>
      <CurrentUserContext.Provider value={{ currentUser, setCurrentUser }}>
        <TokenContext.Provider value={{ token, setToken }}>
          <BrowserRouter>
            <Routes>
              {/* <Route element={<ProtectedRoute></ProtectedRoute>}>  */}
              <Route path="/" element={<Layout />}>
                <Route index element={<Navigate to="homePage" />} />
                <Route path="homePage" element={<HomePage />} />
                <Route path="gymSubscription" element={<GymSubscription />} />
              </Route>
              {/* </Route> */}
              <Route element={<ProtectedRoute></ProtectedRoute>}>
                <Route path={`/user/:userId`} element={<LayoutActive />}>
                  <Route index element={<Navigate to="home" />} />
                  <Route path="home" element={<HomePage />} />
                  <Route path="gymSubscription" element={<GymSubscription />} />
                  <Route path="schedule-registration" element={<ScheduleRegistration />} />
                  <Route path="EnrollInLesson" element={<EnrollInLesson />} />
                  <Route path="subscriberdet" element={<SubscriberDet />} />
                  <Route path="SubscriptionRenewal" element={<Elements stripe={stripePromise}><PaymentForm /></Elements>} />
                </Route>
              </Route>
              <Route element={<ProtectedRoute requiredRole="trainer"></ProtectedRoute>}>
                <Route path={`/trainer/:userId`} element={<LayoutTrainer />}>
                  <Route index element={<Navigate to="home" />} />
                  <Route path="home" element={<Trainer />} />
                </Route>
              </Route>
              <Route element={<ProtectedRoute requiredRole="admin"></ProtectedRoute>}>
                <Route path={`/admin/:userId`} element={<LayoutManagment />}>
                  <Route index element={<Navigate to="home" />} />
                  <Route path="home" element={<Managment />} />
                  <Route path="contactMessages" element={<ContactMessagesAdmin />} />
                  <Route path="userManagement" element={<UsersManagmentAdmin />} />
                  <Route path="classTypes" element={<ClassTypesAdmin />} />
                  <Route path="classes" element={<ClassesAdmin />} />
                  <Route path="payments" element={<PaymentsAdmin />} />
                </Route>
              </Route>
              <Route path='*' element={<Page404 />} />
            </Routes>
          </BrowserRouter>
        </TokenContext.Provider>
      </CurrentUserContext.Provider>
      <ToastContainer
        position="top-center"
        hideProgressBar
        closeOnClick
        pauseOnHover
        limit={3}
        rtl
      />
    </>
  );
}


export default App
