"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import { setAdminForm } from "@/lib/features/adminForm/formSlice";
import { setAdmin } from "@/lib/features/isAdmin/isAdminSlice";

const AdminForm = () => {
    const router = useRouter();
    const dispatch = useDispatch();

    const [form, setForm] = useState({
        adminName: process.env.NEXT_PUBLIC_ADMIN_NAME,
        email: process.env.NEXT_PUBLIC_ADMIN_EMAIL,
        password: process.env.NEXT_PUBLIC_ADMIN_PASSWORD
    });

    const isForm = useSelector(state => state.form.adminForm);

    const handleChange = (e) => {
        setForm(prev => (
            { ...prev, [e.target.name]: e.target.value }
        ));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        dispatch(setAdminForm(false));
        try {
            const { data } = await axios.post("/api/admin/checkAdmin", form);
            dispatch(setAdmin(true));
            router.push("/admin");
            toast.success(data.message);
        } catch (error) {
            toast.error(error?.response?.data?.message || error.message);
        };
    };

    return isForm && (
        <div className="fixed inset-0 bg-black/10 backdrop-blur-[2px] z-21" onClick={() => dispatch(setAdminForm(false))}>
            <form onSubmit={e => toast.promise(handleSubmit(e), { loading: 'Processing...' })} className="relative bg-white border rounded-md px-4 py-3 w-max mx-auto my-15" onClick={(e) => e.stopPropagation()} >
                <p className="absolute top-1 right-4 rotate-x-40 font-semibold cursor-pointer" onClick={() => dispatch(setAdminForm(false))}>X</p>
                <h2 className="text-center text-xl font-semibold my-4"><span className="text-green-500">Admin</span> Form</h2>

                <div>
                    <label htmlFor="adminName">Admin Name</label>
                    <input type="text" placeholder="Admin Name" value={form.adminName} name="adminName" id="adminName" className="focus:outline-none block border border-black/50 focus:border-black px-2 py-1 rounded-md" onChange={handleChange} required={true} />
                </div>
                <div className="my-2">
                    <label htmlFor="email">Email</label>
                    <input type="email" placeholder="Email" value={form.email} name="email" id="email" className="focus:outline-none block border border-black/50 focus:border-black px-2 py-1 rounded-md" onChange={handleChange} required={true} />
                </div>
                <div>
                    <label htmlFor="password">Password</label>
                    <input type="password" placeholder="Password" value={form.password} name="password" id="password" className="focus:outline-none block border border-black/50 focus:border-black px-2 py-1 rounded-md" onChange={handleChange} required={true} />
                </div>

                <button type="submit" className="px-4 py-1 rounded-md border border-black font-semibold  my-2 block mx-auto cursor-pointer">Submit</button>
            </form>
        </div>
    );
};

export default AdminForm;