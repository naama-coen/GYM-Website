import React, { useEffect, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom'
import FullCalendar from '@fullcalendar/react';
import timeGridPlugin from '@fullcalendar/timegrid';
import listPlugin from '@fullcalendar/list';
import interactionPlugin from '@fullcalendar/interaction';
import heLocale from '@fullcalendar/core/locales/he';
import '../css/ScheduleRegistration.css';
import useFetchAPI from './useFetchAPI';
import EnrollInLesson from './EnrollInLesson';
import { CurrentUserContext } from '../App';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Helmet } from "react-helmet-async";

const API_URL = 'http://localhost:3000/';

const ScheduleRegistration = () => {
  const [events, setEvents] = useState([]);
  const [selectedClass, setSelectedClass] = useState(null);
  const { currentUser } = useContext(CurrentUserContext);
  const [subscriptionMessage, setSubscriptionMessage] = useState('');
  const { fetchData } = useFetchAPI();
  const navigate = useNavigate();
  const [needRenewal, setNeedRenewal] = useState(false);

  useEffect(() => {
    const loadEvents = async () => {
      try {
        const today = new Date();
        const lastMonth = new Date(today);
        lastMonth.setDate(today.getDate() - 28);
        const nextMonth = new Date(today);
        nextMonth.setDate(today.getDate() + 28);
        const data = await fetchData(`${API_URL}classSessions`, "GET");
        const formatted = data.classes.map(item => ({
          id: item.id,
          start: item.date_time,
          end: new Date(new Date(item.date_time).getTime() + 60 * 60 * 1000).toISOString(),
          extendedProps: {
            course: item.course_name,
            trainer: item.trainer_name,
            room: item.room_name
          }
        }));
        setEvents(formatted);
      } catch (error) {
        console.log(error);
      }
    };

    loadEvents();
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedClass ? 'hidden' : 'auto';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [selectedClass]);

  const handleSelectClass = async (event) => {
    try {
      const existingEnrollment = await fetchData(
        `${API_URL}sessionSeats/user?sessionId=${event.id}`,
        'GET'
      );

      const subscription = await fetchData(
        `${API_URL}subscriptions/user`,
        'GET'
      );


      if (subscription && subscription[0]) {
        const sub = subscription[0];
        const today = new Date();

        if (typeof sub.entries_left === 'number' && !existingEnrollment) {
          if (sub.entries_left === 0) {
            toast.warn(
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div>המנוי שלך פג תוקף (אזלו כל הכניסות). יש לחדש אותו לפני רישום לשיעורים.</div>
                <button
                  className="renew-btn"
                  onClick={() => navigate(`/user/${currentUser.id}/SubscriptionRenewal`)}
                >
                  חידוש מנוי
                </button>
              </div>,
              {
                className: 'custom-toast',
                bodyClassName: 'custom-toast-body',
                autoClose: false,
                hideProgressBar: true,
                icon: false,
              }
            );
            return;
          }
        }

        if (sub.end_date && !existingEnrollment) {
          const endDate = new Date(sub.end_date);
          const diffDays = Math.ceil((endDate - today) / (1000 * 60 * 60 * 24));
          if (diffDays < 0) {
            toast.warn(
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div>המנוי שלך פג תוקף. יש לחדש אותו לפני רישום לשיעורים.</div>
                <button
                  className="renew-btn"
                  onClick={() => navigate(`/user/${currentUser.id}/SubscriptionRenewal`)}
                >
                  חידוש מנוי
                </button>
              </div>,
              {
                className: 'custom-toast',
                bodyClassName: 'custom-toast-body',
                autoClose: false,
                hideProgressBar: true,
                icon: false,
              }
            );
            return;
          }
        }
        if (sub.end_date) {
          if (new Date(sub.end_date) < event.start) {
            toast.warn(
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ marginBottom: '8px' }}>
                  המנוי שלך יפוג לפני מועד השיעור – לא ניתן להירשם. נא לחדש את המנוי.
                </div>
                <button
                  className="renew-btn"
                  onClick={() => navigate(`/user/${currentUser.id}/SubscriptionRenewal`)}
                >
                  חידוש מנוי
                </button>
              </div>,
              {
                className: 'custom-toast',
                bodyClassName: 'custom-toast-body',
                autoClose: false,
                hideProgressBar: true,
                icon: false,
              }
            );
            return;
          }

        }

      }

      setSelectedClass({
        id: event.id,
        start: event.start,
        end: event.end,
        extendedProps: event.extendedProps
      });
    }
    catch (error) {
      console.error(error);
      toast.error("שגיאה בבדיקת המנוי. נסה שוב מאוחר יותר.", {
        autoClose: 3000,
      });
    }
  };





  const renderEventContent = (eventInfo) => {
    const now = new Date();
    const eventStart = new Date(eventInfo.event.start);
    const isPast = eventStart < now;

    const startHour = new Date(eventInfo.event.start).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    const endHour = new Date(eventInfo.event.end).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });

    return (
      <div
        className={`custom-event-row ${isPast ? 'past-event' : ''}`}
        role={!isPast ? 'button' : undefined}
        tabIndex={!isPast ? 0 : -1}
        onClick={!isPast ? () => handleSelectClass(eventInfo.event) : undefined}
        onKeyDown={(e) => {
          if (!isPast && e.key === 'Enter') {
            handleSelectClass(eventInfo.event);
          }
        }}
      >
        <span className="event-item">{endHour} - {startHour}</span>
        <span className="event-item">{eventInfo.event.extendedProps.course}</span>
        <span className="event-item">{eventInfo.event.extendedProps.trainer}</span>
        <span className="event-item">{eventInfo.event.extendedProps.room}</span>
      </div>
    );
  };




  return (
    <>
      <Helmet>
        <title>הרשמה לשיעורים | FitLine</title>
      </Helmet>
      <div className="calendar-container">
        {subscriptionMessage && (
          <div className="subscription-message">
            {subscriptionMessage}
            {needRenewal && (
              <button
                className="renew-btn"
                onClick={() => navigate(`/user/${currentUser.id}/SubscriptionRenewal`)}
              >
                חידוש מנוי
              </button>
            )}
          </div>
        )}
        <h1>רישום לשיעורים</h1>
        <FullCalendar
          plugins={[timeGridPlugin, interactionPlugin, listPlugin]}
          initialView="listWeek"
          allDaySlot={false}
          locale={heLocale}
          direction="rtl"
          firstDay={0}
          slotMinTime="07:00:00"
          slotMaxTime="21:00:00"
          slotLabelInterval="01:00"
          slotLabelFormat={{
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
          }}

          nowIndicator={false}
          events={events}
          editable={selectedClass === null}
          selectable={selectedClass === null}
          eventContent={renderEventContent}
          height="auto"
        />


        {selectedClass && (
          <div className="modal-overlay">
            <div className="modal-content">
              <EnrollInLesson selectedClass={selectedClass} setSelectedClass={setSelectedClass} />
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default ScheduleRegistration;

