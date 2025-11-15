import express from 'express';
import { getAllUser, registerWithFile, login, register, updateUser } from '../Controllers/usersController.js';
import { uploadUserFile } from '../Middleware/multer.js';
import { verifyToken, isAdmin } from '../Middleware/authenticate.js';
import { handleValidation } from '../Middleware/handleValidation.js'
import { validateRegisterUser, validateLoginUser, validateUpdateUser } from '../Middleware/usersValidation.js'
const router = express.Router();

router.get('',verifyToken ,isAdmin , getAllUser);
router.post('/login', validateLoginUser, handleValidation, login);
router.post('', validateRegisterUser, handleValidation, register);
router.post('/register', uploadUserFile('file'), validateRegisterUser, handleValidation, registerWithFile);
router.put('/:id', verifyToken, validateUpdateUser, handleValidation, updateUser);


export default router;
