import DB from '../DB/DBConnection.js'

export async function getAllCoursesM() {
    try {
        const querySql = `SELECT *, (SELECT COUNT(*) FROM courses) AS totalCount
                          FROM courses;`
        const [course] = await DB.query(querySql, []);
        return course;
    } catch (err) {
        console.error("DB Error - getAllCoursesM:", err);
        throw new Error('FAILED_FETCH_COURSES');
    }
}

export async function getCourseByIDM(id) {
    try {
        const querySql = `SELECT * FROM courses WHERE id=?`
        const [course] = await DB.query(querySql, [id]);
        return course;
    } catch (err) {
        console.error("DB Error - getCourseByIDM:", err);
        throw err;
    }
}

export async function createCourseM(newCourse) {
    try {
        const [existingCourses] = await DB.query(
            'SELECT id FROM courses WHERE name = ?',
            [newCourse.name]
        );
        console.log("existingCourses:", existingCourses.length);
        if (existingCourses.length>0) {
            throw new Error('COURSE_ALREADY_EXISTS');
        }

        const querySql = `INSERT INTO courses (name, description, image_path) VALUES (?, ?, ?)`;
        const [course] = await DB.query(querySql, [newCourse.name, newCourse.description, newCourse.image]);
        return course;

    } catch (err) {
        console.error("DB Error - createCourseM:", err);
        if (err.message === 'COURSE_ALREADY_EXISTS') {
            throw new Error('COURSE_ALREADY_EXISTS');
        }
        if (err.code === 'ER_DUP_ENTRY') {
            throw new Error('COURSE_ALREADY_EXISTS');
        }

        throw new Error('FAILED_CREATE_COURSE');
    }
}


export async function updateCourseM(id, updateCourse) {
    try {
        const querySql = `UPDATE courses SET name=?, description=? WHERE id=?`
        const [course] = await DB.query(querySql, [updateCourse.name, updateCourse.description, id]);
        return course;
    } catch (err) {
        console.error("DB Error - updateCourseM:", err);
        throw new Error('FAILED_UPDATE_COURSE');
    }
}

export async function deleteCourseM(id) {
    try {
        const querySql = `DELETE FROM courses WHERE id=?`
        const [result] = await DB.query(querySql, [id]);
        return result;
    } catch (err) {
        console.error("DB Error - deleteCourseM:", err);
        throw new Error('FAILED_DELETE_COURSE');
    }
}






