import nodemailer from 'nodemailer';
console.log("EMAIL:", process.env.EMAIL_USER);
console.log("PASSWORD:", process.env.EMAIL_PASS ? "Loaded" : "Missing");
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

export default transporter;