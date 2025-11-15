import { getAllCoursesM, getCourseByIDM, createCourseM, updateCourseM, deleteCourseM } from '../Modules/coursesModule.js';

export async function getAllCourses(req, res) {
    try {
        const Courses = await getAllCoursesM();
        res.status(200).json(Courses);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: `An error occurred while fetching the courses.${error}`
        });
    }
}

export async function getCourseByID(req, res) {
    try {
        const course = await getCourseByIDM(req.params.id);
        res.status(200).json(course);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: `An error occurred while fetching the course.${error}`
        });
    }
}

export async function createCourse(req, res) {
    try {
        const { name, description } = req.body;
        const image = req.file?.filename || '';
        console.log("name " + name + " description " + description + " image " + image);
        const newCourseObject = {
            name,
            description,
            image
        };

        const course = await createCourseM(newCourseObject);
        res.status(200).json(course);
    }
    catch (error) {
        console.log(error.message)
        if (error.message === 'COURSE_ALREADY_EXISTS') {
            return res.status(400).json({ success: false, message: 'Course already exists' });
        }
        res.status(500).json({
            success: false,
            message: `An error occurred while creating the course.${error}`
        });
    }
}


export async function updateCourse(req, res) {
    try {
        const id = req.params.id;
        const updateCourseObject = req.body;
        const course = await updateCourseM(id, updateCourseObject);
        res.status(200).json(course);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: `An error occurred while updating the course.${error}`
        });
    }
}

export async function deleteCourse(req, res) {
    try {
        await deleteCourseM(req.params.id);
        res.status(200).json({ message: 'course deleted successfully' });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: `An error occurred while deleting the course.${error}`
        });
    }
}

