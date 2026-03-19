import { connect } from "../../../../dbConfig/dbConfig";
import User from "../../../../models/userModel";
import { NextRequest,NextResponse } from "next/server";
import bcryptjs from "bcryptjs";
import { sendEmail } from "@/src/helpers/mailer";



connect();


// For POST requests

export async function POST(request:NextRequest){
    try {
        //
        const reqBody=await request.json();
        const {username,email,password}=reqBody;
        if(!username||!email||!password){
            console.log("The required fields are missing.Registration failed!");
            return NextResponse.json(
                {error:"usernam,email and password are required!"},
                {status:400}
            )
        }
        // check if the user already exixts
        const user=await User.findOne({email});

        if(user){
            return NextResponse.json({error: "user already exists!"},{status:402})
        }
        // hash password
        const salt=await bcryptjs.genSalt(10);
        const hashedPassword=await bcryptjs.hash(password,salt);

        const newUser=new User({
            username,
            email,
            password:hashedPassword,

        })

        const savedUser=await newUser.save();
        console.log(savedUser);

        // Send verification email

        await sendEmail({email,emailType:"VERIFY",userId:savedUser._id});

        return NextResponse.json(
            {message:"User created successfully",
             success:true,
             savedUser
            }
        )


    } catch (error:any) { // here sescribing the type as any is important
        //
        return NextResponse.json({error: error.message},{
            status:500
        })
    }
}