import nodemailer from 'nodemailer';
import User from '../models/userModel';
import bcryptjs from 'bcryptjs';

export const sendEmail = async ({ email, emailType, userId }: any) => {
    try {
        // create a hashed Token
        const hashedToken = await bcryptjs.hash(userId.toString(), 10);
        if (emailType === "VERIFY") {
            //
            await User.findByIdAndUpdate(userId, { verifyToken: hashedToken, verifyTokenExpiry: Date.now() + 3600000 });
        }
        else if (emailType === "RESET") {
            await User.findByIdAndUpdate(userId, { forgotPasswordToken: hashedToken, forgotPasswordTokenExpiry: Date.now() + 3600000 });
        }

        // Looking to send emails in production? Check out our Email API/SMTP product!
        // this code initializes an email tranfer service using nodemailer library
        var transport = nodemailer.createTransport({
            host: "sandbox.smtp.mailtrap.io",// this tells nodemailer the 'address' of the mailtrap server it needs to communicate with
            port: 2525,// this is the port that the mailtrap server is using
            auth: {
                user: process.env.MAILTRAP_USER,
                pass: process.env.MAILTRAP_PASS
            }
        });

        // This defines the mail content and dynamically changes it depending on the emailType
        const mailOptions = {
            from: 'admin@gmail.com',
            to: email,
            subject: emailType === "VERIFY" ? "Verify your email" : "Reset your Password",
            html: `<p>Click <a href="${process.env.DOMAIN}/${emailType === "VERIFY" ? "verifyemail" : "resetpassword"}?token=${hashedToken}">here</a> to 
    ${emailType === "VERIFY" ? "Verify your email" : "Reset your Password"}
    or copy/paste the link below in your browser.<br>${process.env.DOMAIN}/${emailType === "VERIFY" ? "verifyemail" : "resetpassword"}?token=${hashedToken}
    </p>`


        }
        const mailresponse = await transport.sendMail(mailOptions);// Mail response will store the response object from the server.This sends the email through SMTP server.
        return mailresponse;

    } catch (error: any) {
        throw new Error(error.message);
    }
}