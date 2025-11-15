import express from 'express';
import { getAllCourses, getCourseByID, createCourse, updateCourse, deleteCourse } from '../Controllers/coursesController.js';
import { verifyToken, isAdmin } from '../Middleware/authenticate.js';
import { handleValidation } from '../Middleware/handleValidation.js'
import { uploadClassTypeImage } from '../Middleware/multer.js';
import {validateGetAllCourses, validateCreateCourse, validateUpdateCourse, validateDeleteCourse} from '../Middleware/coursesValidation.js'
const router = express.Router();

router.get('',validateGetAllCourses,handleValidation, getAllCourses);
router.get('/:id', getCourseByID);
router.post('', uploadClassTypeImage('image'),validateCreateCourse, handleValidation, verifyToken, isAdmin, createCourse);
router.put('/:id' , validateUpdateCourse,handleValidation, verifyToken, isAdmin, updateCourse);
router.delete('/:id', validateDeleteCourse, handleValidation,verifyToken, isAdmin, deleteCourse);

export default router;
