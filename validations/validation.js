import { body } from "express-validator";

export const registerValidation = [
    body('email', 'Email is uncorrect').isEmail(),
    body('password', 'Password must be long then 5 symbols').isLength({min: 5}),
    body('fullName', 'FullName must be long then 5 symbols').isLength({min: 5}),
    //body('avatarUrl', 'AvatarUrl does not url').optional().isURL(),
    //body('avatarUrl', 'AvatarUrl does not url').isLength({min: 5}),
];

export const loginValidation = [
    body('email', 'Email is uncorrect').isEmail(),
    body('password', 'Password must be long then 5 symbols').isLength({min: 5}),
];

export const postCreateValidation = [
    body('title', 'Input Title').isLength({min: 3}).isString(),
    body('text', 'Input Text').isLength({min: 10}).isString(),
    body('tags', 'Input tags array').optional().isString(),
    body('imageUrl', 'ImageUrl does not url').optional().isString(),
];