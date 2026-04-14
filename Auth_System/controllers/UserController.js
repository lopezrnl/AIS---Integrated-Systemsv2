import * as UserModel from '../models/UserModel.js';

export const register = async (req, res, next) => {
    const {
        name,
        birthdate,
        address,
        program,
        studentStatus,
        email,
        password} = req.body;

    try {
        const userProfile = {name, birthdate, address, program, studentStatus};
        const user = await UserModel.createUser(userProfile, email, password);
        res.status(200).json({
            success : true,
            message : [
                {result: "A new account has been created."},
            ]
        });
    }catch(e) {
        next(e);
    }   
};

export const login = async (req, res, next) => {
    const {email, password} = req.body;
    try {
        const token = await UserModel.login(email, password);
        res.status(200).json({
            success : true,
            message : [
                {result: "Login successful.", token: token},
            ]
        });
    }catch(e) {
        next(e);
    }   
};