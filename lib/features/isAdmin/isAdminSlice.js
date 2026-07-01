import { createSlice } from '@reduxjs/toolkit'

const isAdmin = createSlice({
    name: "IsAdmin",
    initialState: {
        admin: false,
    },
    reducers: {
        setAdmin: (state, action) => {
            state.admin = action.payload;
        },
    }
});

export const { setAdmin } = isAdmin.actions;
export default isAdmin.reducer;