import dotenv from 'dotenv';

dotenv.config();

export const env = {
    baseurl: process.env.BASE_URL!,
    username: process.env.USERNAME!,
    password: process.env.PASSWORD!
};