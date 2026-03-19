import { connect } from "../../../../dbConfig/dbConfig";
import User from "@/src/models/userModel";
import { sendEmail } from "@/src/helpers/mailer";
import { NextResponse, NextRequest } from "next/server";

connect();// Connecting to the dB

export async function POST(request: NextRequest) {
    try {
        const reqBody = await request.json();
        const { email } = reqBody;
        const user = await User.findOne({ email });
        if (!user) {
            return NextResponse.json({ error: "User not found!" }, { status: 400 });
        }

        await sendEmail({ email, emailType: "RESET", userId: user._id });
        return NextResponse.json({
            //
            message: "Password reset email sent!",
            success: true
        })

    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}