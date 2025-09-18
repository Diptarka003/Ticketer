import { text } from "express"
import nodemailer from "nodemailer"
export const sendMail=async(to,subject,text)=>
{
    try{
        const transporter = nodemailer.createTransport({
           host: process.env.MAILTRAP_SMTP_HOST,
           port: process.env.MAILTRAP_SMTP_PORT,
           secure: false, // true for 465, false for other ports
           auth: {
                   user: process.env.MAILTRAP_SMTP_USERNAME,
                   pass: process.env.MAILTRAP_SMTP_PASSWORD,
                },
        });
        const info = await transporter.sendMail({
        from: "Inngest TMS ",
        to,
        subject,
        text,
       });

  console.log("Message sent:", info.messageId);

    }
    catch(error){
        console.log("Mail error", error.message)
        throw error
    }
}