import express, { Request, Response, NextFunction } from 'express';
import nodemailer, { Transporter } from 'nodemailer';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();

const app: express.Application = express();
const PORT: number = 3000;

app.use(cors());
app.use(bodyParser.json());

interface EmailData {
    email: string;
    phone: string;
    name: string;
    studentName: string;
    studentAge: number | string;
    program: string;
    message: string;
}

const transporter: Transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.GMAIL_EMAIL as string,
        pass: process.env.GMAIL_PASSWORD as string,
    },
});

const validateInput = (data: EmailData): string[] => {
    const { email, phone, name, studentName, studentAge, program, message } = data;
    const errors: string[] = [];

    if (!name || typeof name !== 'string' || name.trim() === '') {
        errors.push('Name is required and must be a non-empty string');
    }
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
        errors.push('Valid email is required');
    }
    if (!phone || !/^\+?\d{10,15}$/.test(phone)) {
        errors.push('Valid phone number is required (10-15 digits, optional leading +)');
    }
    if (!studentName || typeof studentName !== 'string' || studentName.trim() === '') {
        errors.push('Student name is required and must be a non-empty string');
    }
    if (!studentAge || isNaN(Number(studentAge)) || Number(studentAge) < 3 || Number(studentAge) > 18) {
        errors.push('Student age is required and must be a number between 3 and 18');
    }
    if (!program || typeof program !== 'string' || program.trim() === '') {
        errors.push('Program is required and must be a non-empty string');
    }
    if (!message || typeof message !== 'string' || message.trim().length < 10) {
        errors.push('Message is required and must be at least 10 characters long');
    }

    return errors;
};

app.post('/send-email', (req: Request<{}, {}, EmailData>, res: Response) => {
    const { email, phone, name, studentName, studentAge, program, message } = req.body;

    const errors = validateInput(req.body);
    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }

    const mailOptions = {
        from: process.env.GMAIL_EMAIL as string,
        to: email,
        subject: 'New Contact Form Submission',
        text: `
      Name: ${name}
      Phone: ${phone}
      Student Name: ${studentName}
      Student Age: ${studentAge}
      Program: ${program}
      Message: ${message}
    `,
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.error('Error sending email:', error);
            return res.status(500).json({ error: 'Failed to send email', details: error.message });
        }
        console.log('Email sent:', info.response);
        res.status(200).json({ message: 'Email sent successfully' });
    });
});

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error('Server error:', err);
    res.status(500).json({ error: 'Internal server error', details: err.message });
});

app.get("/", (req, res) => { res.status(200).json("Hello world") })

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});