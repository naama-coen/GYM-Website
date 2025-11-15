import React, { useState, useEffect, useRef } from "react";
import useFetchAPI from './useFetchAPI';
import { FaDumbbell, FaInfoCircle } from "react-icons/fa";
import '../css/ClassTypesAdmin.css';
import { validateCourseForm } from '../Validations/courseValidations'
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
const API_URL = 'http://localhost:3000/';
import { Helmet } from "react-helmet-async";

export default function ClassTypesAdmin() {
    const { fetchData } = useFetchAPI();
    const [classTypes, setClassTypes] = useState(null);
    const [newType, setNewType] = useState({ name: '', description: '', image_path: '' });
    const [isAdded, setIsAdded] = useState(false);
    const [errors, setErrors] = useState(null);
    const [nameError, setNameError] = useState(null);
    const [descriptionError, setDescriptionError] = useState(null);
    const [imageError, setImageError] = useState(null);
    const fileInputRef = useRef(null);
    useEffect(() => {
        const courses = async () => {
            try {
                const data = await fetchData(`${API_URL}courses`, 'GET');
                setClassTypes(data);
                console.log(classTypes);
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
        courses();
    }, [isAdded]);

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

    const handleChange = (e) => {
        const { name, value } = e.target;
        setNewType(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        setNewType(prev => ({ ...prev, image_path: e.target.files[0] }));
    };

    const handleAddType = async () => {
        try {
            validateCourseForm(newType.name, newType.description, newType.image_path)

            const formData = new FormData();
            formData.append('name', newType.name);
            formData.append('description', newType.description);
            formData.append('image', newType.image_path);

            await fetchData(`${API_URL}courses`, 'POST', formData, true);

            setNewType({ name: '', description: '', image_path: '' });
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
            setIsAdded(prev => (!prev))
            setNameError(null);
            setDescriptionError(null);
            setImageError(null);
            setErrors(null);
        } catch (error) {
            if (typeof error === 'object' && !Array.isArray(error)) {
                if (error.message) {
                    setErrors(<div className="field-error">{error.message}</div>);
                } else if (error.errors) {
                    const message = (
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <div><b>server error</b></div>
                            {error.errors.map((err, index) => (
                                <div key={index}>{err.msg}</div>
                            ))}
                        </div>
                    );
                    setErrors(message);
                } else {
                    setNameError(error.name || null);
                    setDescriptionError(error.description || null);
                    setImageError(error.image || null);
                }
            } else {
                setErrors(<div>אירעה שגיאה כללית </div>);
            }
        }
    };


    if (!classTypes)
        return (<div>טוען שיעורים</div>);
    return (
        <>
            <Helmet>
                <title>מנהל | סוגי שיעורים | FitLine</title>
            </Helmet>
            <div className="class-types-admin">
                <div className="class-types-layout">
                    <form className="add-class-type-form" onSubmit={e => { e.preventDefault(); handleAddType(); }}>
                        <h1>הוספת סוג שיעור :</h1>
                        <input
                            name="name"
                            placeholder="שם השיעור"
                            value={newType.name}
                            onChange={handleChange}
                        />
                        <textarea
                            name="description"
                            placeholder="תיאור"
                            value={newType.description}
                            onChange={handleChange}
                        />
                        {descriptionError && <div className="field-error">{descriptionError}</div>}

                        <input
                            type="file"
                            name="image"
                            accept="image/*"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                        />
                        {imageError && <div className="field-error">{imageError}</div>}

                        {errors && errors}
                        <button type="submit">הוסף סוג שיעור</button>
                    </form>

                    <div className="class-types-list">
                        {classTypes.map(type => {
                            return (
                                <div key={type.id} className="class-type-card">
                                    <div
                                        className="card-background"
                                        style={{
                                            backgroundImage: `url(${API_URL}uploads/${type.image_path})`
                                        }}
                                    />
                                    <div className="card-content">
                                        <h3>{type.name}</h3>
                                        <h4><FaInfoCircle size={16} style={{ marginLeft: 6 }} /> <strong>תיאור:</strong></h4>
                                        <p>{type.description}</p>
                                    </div>
                                </div>
                            );
                        })}

                    </div>
                </div>
            </div>
        </>
    );
}