import * as AuthService from '../services/authService.js';

export const registerStudent = async (req, res) => {
    const { id, firstName, lastName, dob, course, major, status } = req.body;
    try {
        const studentProfile = {
            id, firstName, lastName, dob, course, major, status
        }

        const response = await AuthService.registerStudent(studentProfile);
        res.status(201).json({
            success: true,
            message: response 
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "An error occurred while registering the student."
        });
    }
}