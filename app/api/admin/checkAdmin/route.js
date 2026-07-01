import { NextResponse as res } from "next/server";

export const POST = async (req) => {
    try {
        const form = await req.json();
        if (form.adminName !== process.env.NEXT_PUBLIC_ADMIN_NAME || form.email !== process.env.NEXT_PUBLIC_ADMIN_EMAIL || form.password !== process.env.NEXT_PUBLIC_ADMIN_PASSWORD) {
            return res.json({ message: "Invalid data" }, { status: 401 });
        }
        return res.json({ message: "Welcome Admin!" }, { status: 200 });
    } catch (error) {
        console.log(error.message);
        return res.json({ error: error.code || error.message }, { status: 400 });
    };
};