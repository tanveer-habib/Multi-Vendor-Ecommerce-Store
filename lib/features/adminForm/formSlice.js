import { createSlice } from '@reduxjs/toolkit'

const formSlice = createSlice({
    name: "Boolean",
    initialState: {
        adminForm: false,
    },
    reducers: {
        setAdminForm: (state, action) => {
            state.adminForm = action.payload;
        },
    }
});

export const { setAdminForm } = formSlice.actions;
export default formSlice.reducer;