import express from 'express';
import {getAllClassSessions,getTrainerClassesThisMonth,getClassSessionByID,createClassSession,updateClassSession,deleteClassSession} from '../Controllers/classSessionsController.js';
import {validateGetAllClassSessions, validateGetClassSessionByID, validateCreateClassSession, validateUpdateClassSession, validateDeleteClassSession} from '../Middleware/classSessionsValidation.js'
import { handleValidation } from '../Middleware/handleValidation.js'
import { verifyToken, isAdmin } from '../Middleware/authenticate.js';

const router = express.Router();

router.get('',validateGetAllClassSessions, handleValidation, verifyToken, getAllClassSessions);
router.get('/trainer/:id',verifyToken,validateGetClassSessionByID, getTrainerClassesThisMonth);
router.get('/:id',validateGetClassSessionByID, handleValidation, getClassSessionByID);
router.post('',validateCreateClassSession,handleValidation, verifyToken,isAdmin, createClassSession);
router.put('/:id',validateUpdateClassSession,handleValidation, verifyToken,isAdmin, updateClassSession);
router.delete('/:id',validateDeleteClassSession, handleValidation, verifyToken,isAdmin, deleteClassSession);

export default router;
