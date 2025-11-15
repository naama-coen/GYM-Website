import mysql from 'mysql2/promise';
import crypto from 'crypto';
import dotenv from 'dotenv';
import { getAllUserM, loginM, registerM, updateUserM } from '../Modules/usersModule.js';
import { generateAccessToken } from '../Middleware/authenticate.js'

export async function register(req, res) {
    try {
        const userObj = req.body;
        const hashedPassword = crypto.createHash('sha256').update(userObj.password).digest('hex');
        const newUserObj = { ...userObj, password: hashedPassword };

        const result = await registerM(newUserObj);

        const userInfo = {
            id: result.insertId,
            username: result.username,
            role: result.role
        };

        const token = generateAccessToken(userInfo);

        res.status(201).json({
            success: true,
            message: 'User created successfully',
            token,
            userId: result.insertId,
            user: {
                id: result.insertId,
                name: result.name,
                username: result.username,
                email: result.email,
                role: result.role
            }
        });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({
                success: false,
                message: 'Username already exists',
                code: 'USERNAME_EXISTS'
            });
        }

        console.error('Registration error:', error);
        res.status(500).json({
            success: false,
            message: `An error occurred while creating the user${error}`,
            code: 'REGISTRATION_FAILED'
        });
    }
}

export async function registerWithFile(req, res) {
    try {
        const userObj = req.body;
        const file = req.file;

        const hashedPassword = crypto.createHash('sha256').update(userObj.password).digest('hex');
        const newUserObj = {
            ...userObj,
            password: hashedPassword,
            filePath: file?.filename ? `/uploads/${file.filename}` : null
        };

        const result = await registerM(newUserObj);

        const token = generateAccessToken({
            id: result.insertId,
            username: result.username,
            role: result.role
        });

        res.status(201).json({
            success: true,
            message: 'User created successfully',
            token,
            userId: result.insertId,
            user: {
                id: result.insertId,
                name: result.name,
                username: result.username,
                email: result.email,
                role: result.role
            }
        });
    } catch (error) {
        if (error.message === 'USERNAME_ALREADY_EXISTS' || error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({
                success: false,
                message: 'Username already exists',
                code: 'USERNAME_EXISTS'
            });
        }

        res.status(500).json({
            success: false,
            message: `An error occurred while creating the user${error}`,
            code: 'REGISTRATION_FAILED'
        });
    }
}

export async function login(req, res) {
    try {
        const { username, password } = req.body;
        const hashedPassword = crypto.createHash('sha256').update(password).digest('hex');

        const result = await loginM(username, hashedPassword);
        if (!result) {
            return res.status(401).json({
                success: false,
                message: 'Invalid username or password',
                code: 'INVALID_CREDENTIALS'
            });
        }

        const userInfo = {
            id: result.id,
            username: result.username,
            role: result.role
        };

        const token = generateAccessToken(userInfo);

        res.status(200).json({
            success: true,
            message: 'Login successful',
            token,
            user: result
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: `An error occurred during login${error}`,
            code: 'LOGIN_FAILED'
        });
    }
}

export async function getAllUser(req, res) {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const role = req.query.role || null;

        const users = await getAllUserM(page, limit,role);
        if (!users) {
            return res.status(404).json({
                success: false,
                message: 'Cannot fetch users',
                code: 'FETCH_USERS_ERROR'
            });
        }

        res.status(200).json(users);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: `Failed to fetch users${error}`,
            code: 'FETCH_USERS_ERROR'
        });
    }
}

export async function updateUser(req, res) {
    try {
        const { name, username, email, phone } = req.body;
        const userObj = { name, username, email, phone };
        const id = req.userId;
        const result = await updateUserM(userObj, id);

        res.status(201).json({
            success: true,
            message: 'User updated successfully',
            result
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: `Failed to update user${error}`,
            code: 'UPDATE_FAILED'
        });
    }
}