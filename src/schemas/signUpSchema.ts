import {z} from "zod"

export const usernameValidation = z
    .string()
    .min(2 , "Username musy be atleast 2 characters")
    .max(20 , "Username must be no more than 20 characters")
    .regex(/^[a-zA-z0-9_]+$/ , "Username must not contain special character")

export const signuUpSchema = z.object({
    username : usernameValidation,
    email : z.string().email({message:"Invalid email address"}),
    password: z.string().min(6 , {message: "Password must be of 6 characters"})
})