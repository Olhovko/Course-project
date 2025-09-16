import axios from "axios"

export const sendMail = async (name: string, email: string, program: string, studentName: string, studentAge: string, message: string, phone: string) => {
    const response = await axios.post('http://localhost:5173/send-email', { name, email, program, studentName, studentAge, message, phone })
    return response.data
}