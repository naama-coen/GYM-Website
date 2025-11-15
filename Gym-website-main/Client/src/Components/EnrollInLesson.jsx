import React, { useState, useContext, useEffect } from 'react';
import '../css/EnrollInLesson.css';
import useFetchAPI from './useFetchAPI';
import { CurrentUserContext } from '../App'
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const API_URL = 'http://localhost:3000/';


const studioA = [
    { id: 1, label: '1', top: '26%', left: '82%' },
    { id: 2, label: '2', top: '33%', left: '69%' },
    { id: 3, label: '3', top: '11%', left: '75%' },
    { id: 4, label: '4', top: '20%', left: '61%' },
    { id: 5, label: '5', top: '25%', left: '47%' },
    { id: 6, label: '6', top: '20%', left: '33%' },
    { id: 7, label: '7', top: '11%', left: '20%' },
    { id: 8, label: '8', top: '25%', left: '12%' },
    { id: 9, label: '9', top: '11%', left: '3%' },

    { id: 10, label: '10', top: '41%', left: '88%' },
    { id: 11, label: '11', top: '50%', left: '65%' },
    { id: 12, label: '12', top: '40%', left: '53%' },
    { id: 13, label: '13', top: '52%', left: '44%' },
    { id: 14, label: '14', top: '65%', left: '55%' },
    { id: 15, label: '15', top: '40%', left: '33%' },
    { id: 16, label: '16', top: '40%', left: '20%' },
    { id: 17, label: '17', top: '57%', left: '13%' },
    { id: 18, label: '18', top: '40%', left: '2%' },

    { id: 19, label: '19', top: '53%', left: '79%' },
    { id: 20, label: '20', top: '72%', left: '86%' },
    { id: 21, label: '21', top: '58%', left: '30%' },
    { id: 22, label: '22', top: '67%', left: '72%' },
    { id: 23, label: '23', top: '70%', left: '40%' },
    { id: 24, label: '24', top: '73%', left: '20%' },
    { id: 25, label: '25', top: '75%', left: '4%' },
];

const studioB = [
    { id: 1, label: '1', top: '23%', left: '68%' },
    { id: 2, label: '2', top: '28%', left: '49%' },
    { id: 3, label: '3', top: '23%', left: '30%' },
    { id: 4, label: '4', top: '23%', left: '10%' },
    { id: 5, label: '5', top: '39%', left: '85%' },
    { id: 6, label: '6', top: '42%', left: '68%' },
    { id: 7, label: '7', top: '47%', left: '52%' },
    { id: 8, label: '8', top: '42%', left: '35%' },
    { id: 9, label: '9', top: '43%', left: '18%' },
    { id: 10, label: '10', top: '45%', left: '3%' },
    { id: 11, label: '11', top: '60%', left: '84%' },
    { id: 12, label: '12', top: '63%', left: '65%' },
    { id: 13, label: '13', top: '65%', left: '45%' },
    { id: 14, label: '14', top: '63%', left: '29%' },
    { id: 15, label: '15', top: '65%', left: '12%' },
];

const studioC = [
    { id: 1, label: '1', top: '25%', left: '5%' },
    { id: 2, label: '2', top: '25%', left: '20%' },
    { id: 3, label: '3', top: '25%', left: '35%' },
    { id: 4, label: '4', top: '25%', left: '50%' },
    { id: 5, label: '5', top: '25%', left: '65%' },
    { id: 6, label: '6', top: '25%', left: '80%' },

    { id: 7, label: '7', top: '47%', left: '5%' },
    { id: 8, label: '8', top: '47%', left: '20%' },
    { id: 9, label: '9', top: '47%', left: '35%' },
    { id: 10, label: '10', top: '47%', left: '50%' },
    { id: 11, label: '11', top: '47%', left: '65%' },
    { id: 12, label: '12', top: '47%', left: '80%' },

    { id: 13, label: '13', top: '69%', left: '5%' },
    { id: 14, label: '14', top: '69%', left: '20%' },
    { id: 15, label: '15', top: '69%', left: '35%' },
    { id: 16, label: '16', top: '69%', left: '50%' },
    { id: 17, label: '17', top: '69%', left: '65%' },
    { id: 18, label: '18', top: '69%', left: '80%' },
];

const SpinRoom = [
    { id: 1, label: '1', top: '25%', left: '5%' },
    { id: 2, label: '2', top: '25%', left: '20%' },
    { id: 3, label: '3', top: '25%', left: '35%' },
    { id: 4, label: '4', top: '25%', left: '50%' },
    { id: 5, label: '5', top: '25%', left: '65%' },
    { id: 6, label: '6', top: '25%', left: '80%' },

    { id: 7, label: '7', top: '47%', left: '5%' },
    { id: 8, label: '8', top: '47%', left: '20%' },
    { id: 9, label: '9', top: '47%', left: '35%' },
    { id: 10, label: '10', top: '47%', left: '50%' },
    { id: 11, label: '11', top: '47%', left: '65%' },
    { id: 12, label: '12', top: '47%', left: '80%' },

    { id: 13, label: '13', top: '69%', left: '5%' },
    { id: 14, label: '14', top: '69%', left: '20%' },
    { id: 15, label: '15', top: '69%', left: '35%' },
    { id: 16, label: '16', top: '69%', left: '50%' },
    { id: 17, label: '17', top: '69%', left: '65%' },
    { id: 18, label: '18', top: '69%', left: '80%' },
];


const PilatesMachinesRoom = [
    { id: 1, label: '1', top: '25%', left: '15%' },
    { id: 2, label: '2', top: '25%', left: '30%' },
    { id: 3, label: '3', top: '25%', left: '45%' },
    { id: 4, label: '4', top: '25%', left: '60%' },
    { id: 5, label: '5', top: '25%', left: '75%' },

    { id: 6, label: '6', top: '47%', left: '15%' },
    { id: 7, label: '7', top: '47%', left: '30%' },
    { id: 8, label: '8', top: '47%', left: '45%' },
    { id: 9, label: '9', top: '47%', left: '60%' },
    { id: 10, label: '10', top: '47%', left: '75%' },

    { id: 11, label: '11', top: '69%', left: '15%' },
    { id: 12, label: '12', top: '69%', left: '30%' },
    { id: 13, label: '13', top: '69%', left: '45%' },
    { id: 14, label: '14', top: '69%', left: '60%' },
    { id: 15, label: '15', top: '69%', left: '75%' },
];


export default function EnrollInLesson({ selectedClass, setSelectedClass }) {
    const [selectedSeat, setSelectedSeat] = useState(null);
    const [lastSelectedSeat, setLastSelectedSeat] = useState(null);
    const [seats, setSeats] = useState(null);
    const { currentUser } = useContext(CurrentUserContext);
    const { fetchData } = useFetchAPI();

    useEffect(() => {
        const loadSeats = async () => {
            try {
                const data = await fetchData(`${API_URL}sessionSeats?sessionId=${selectedClass.id}`, "GET");
                setSeats(data);
                const userSeat = await fetchData(`${API_URL}sessionSeats/user?sessionId=${selectedClass.id}`, "GET");
                if (userSeat) setLastSelectedSeat(userSeat.seat_number);
            } catch (error) {
                console.log(error);
            }
        };

        loadSeats();
    }, [selectedClass.id]);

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

    const getStudioLayout = () => {
        const room = selectedClass.extendedProps.room;
        let layout = [];

        switch (room) {
            case 'Studio A': layout = studioA; break;
            case 'Studio B': layout = studioB; break;
            case 'Studio C': layout = studioC; break;
            case 'Spin Room': layout = SpinRoom; break;
            case 'Pilates Machines Room': layout = PilatesMachinesRoom; break;
            default: return [];
        }

        return layout.map(seat => {
            const match = seats.find(s => s.seat_number === seat.id);
            return {
                ...seat,
                status: match?.status || 'available',
                user_id: match?.user_id || null
            };
        });
    };

    const handleSeat = (id) => {
        setSelectedSeat(prev => prev === id ? null : id);
    };

    const formatDate = (isoString) => {
        return new Date(isoString).toISOString().slice(0, 10);
    };


    const handelBookSeat = async () => {
        if (selectedSeat === null) return;

        try {
            const body = {
                sessionId: selectedClass.id,
                seatNumber: selectedSeat
            };

            lastSelectedSeat
                ? await fetchData(`${API_URL}sessionSeats/switch`, "PUT", body)
                : await fetchData(`${API_URL}sessionSeats/book`, "PUT", body);

            const userMembership = await fetchData(`${API_URL}subscriptions/user`, "GET");

            if (userMembership[0]?.membership_name === "10-Entry Card") {
                const userMembershipupdated = {
                    ...userMembership[0],
                    entries_left: userMembership[0].entries_left - 1,
                    start_date: formatDate(userMembership[0].start_date),
                };
                !lastSelectedSeat && await fetchData(`${API_URL}subscriptions/${userMembership[0].user_id}`, "PUT", userMembershipupdated);
            }

            toast.success("!Seat booked successfully",
                {
                    className: 'custom-toast',
                    bodyClassName: 'custom-toast-body',
                    progressClassName: 'custom-toast-progress',
                    autoClose: 2000,
                    hideProgressBar: true,
                    icon: false,

                });
            setSelectedClass(null);
            setSelectedSeat(null);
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


    const handelUnBookSeat = async () => {
        if (lastSelectedSeat === null) return;

        try {
            const body = {
                sessionId: selectedClass.id,
            };

            await fetchData(`${API_URL}sessionSeats/unBook`, "PUT", body);

            const userMembership = await fetchData(`${API_URL}subscriptions/user`, "GET");

            if (userMembership[0]?.membership_name === "10-Entry Card") {
                const userMembershipupdated = {
                    ...userMembership[0],
                    entries_left: userMembership[0].entries_left + 1,
                    start_date: formatDate(userMembership[0].start_date),
                };

                await fetchData(`${API_URL}subscriptions/${userMembership[0].user_id}`, "PUT", userMembershipupdated);
            }
            toast.success("!Seat unbooked successfully",
                {
                    className: 'custom-toast',
                    bodyClassName: 'custom-toast-body',
                    progressClassName: 'custom-toast-progress',
                    autoClose: 2000,
                    hideProgressBar: true,
                    icon: false,
                });
            setLastSelectedSeat(null);
            setSelectedClass(null);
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



    if (!seats) {
        return <div className="loading">טוען מקומות...</div>;
    }

    const studioLayout = getStudioLayout();

    return (
        <>
            <button onClick={() => setSelectedClass(null)}>X</button>
            {lastSelectedSeat && <button onClick={handelUnBookSeat}>בטל השתתפות</button>}
            <div className="class-info-center">
                <h1 className="studio-title">מפת המקומות בסטודיו</h1>
                <h2>{selectedClass.extendedProps.course} - {selectedClass.extendedProps.trainer}</h2>
            </div>

            <div className="studio-container">
                {studioLayout.map(seat => {
                    const isSelected = selectedSeat === seat.id;
                    const isLastSelected = lastSelectedSeat === seat.id;
                    const isOccupied = seat.status === 'occupied';

                    return (
                        <div
                            key={seat.id}
                            onClick={() => !isOccupied && handleSeat(seat.id)}
                            className={`seat ${isSelected ? 'selected' : ''} ${isOccupied ? 'occupied' : ''}`}
                            style={{ top: seat.top, left: seat.left }}
                            data-label={seat.label}
                        >
                            {(isSelected || (isLastSelected && !selectedSeat) || (isOccupied && !isLastSelected)) ? 'X' : seat.label}
                        </div>
                    );
                })}
                <div className="label" style={{ top: '36%', left: '93.5%', transform: 'rotate(270deg)', transformOrigin: 'left top' }}>דלת</div>
                <div className="label" style={{ top: '5%', left: '45%' }}>מדריך</div>
                <div className="label" style={{ top: '90%', left: '60%' }}>עמוד</div>
                <div className="label" style={{ top: '90%', left: '30%' }}>דלת כניסה</div>
            </div>

            {selectedSeat !== null && (
                <button className="confirm-button" onClick={handelBookSeat}>
                    אשר בחירה
                </button>
            )}
        </>
    );
}