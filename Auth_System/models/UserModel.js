import pool from '../config/db.js';
import validator from 'validator';
import bcrypt from 'bcryptjs';
import JsonWebTokenError from 'jsonwebtoken';

export const createUser = async (UserProfile, email, password) => {
    if(email.trim() === '' ||
       password.trim() === ''){
        const error = new TypeError(
            'Email and password are required.'
        )
        error.statusCode = 400;
        throw error;
    }

    if(!validator.isEmail(email)){
        const error = new TypeError(
            'Invalid email address.'
        )
        error.statusCode = 400;
        throw error;
    }

    if(!validator.isStrongPassword(password)) {
        const error = new TypeError(
            'Password is not strong enough.'
        )
        error.statusCode = 400;
        throw error;
    }

    const [user] = await pool.query(
        'SELECT email FROM tbluser WHERE email = ?', [email]);

    if(user.length === 1){
        const error = new Error(`The email ${email} is already used.`)
        error.statusCode = 400;
        throw error;
    }

    const response = await fetch (
       `https://ais-simulated-legacy.onrender.com/api/students` , {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userProfile)
        });
        const result = await response.json();

    const salt = bcrypt.genSaltSync(10);
    const hashedPassword = bcrypt.hashSync(password, salt);

    const [newUser] = await pool.query(
        'INSERT INTO tbluser (email, password) VALUES (?, ?)',
        [email, hashedPassword]
    );
    return newUser;
}

export const login = async (email, password) => {
    if(email.trim() === '' || password.trim() === ''){
        const error = new Error(
            'Email and password are required.'
        )
        error.statusCode = 400;
        throw error;
    }

    const [user] = await pool.query(
        'SELECT * FROM tbluser WHERE email = ?', [email]);
    if(user.length === 0){
        const error = new Error(
            `An account with the email: ${email} does not exist.`
        );
        error.statusCode = 400;
        throw error;
    }

    if(!bcrypt.compareSync(password, user[0].password)){
        const error = new Error(
            'Incorrect password.'
        );
        error.statusCode = 400;
        throw error;
    }

    const token = JsonWebTokenError.sign(
        {id: user[0].id},
        process.env.SECRET,
        {expiresIn: '1d'}
    );
    return token;
}

export const getUsers = async (id) => {
    if(parseInt(id) === NaN){
        throw new TypeError('Invalid ID.');
    }

    const [user] = await pool.query(
        'SELECT * FROM tbluser WHERE id = ?', [id]
    );
    return user;
}