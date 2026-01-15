import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
    isLoading: false,
    customerList: [],
};

export const fetchAllCustomers = createAsyncThunk(
    "/admin/fetchAllCustomers",
    async () => {
        const result = await axios.get(
            `${import.meta.env.VITE_API_URL}/admin/customers/get`
        );

        return result?.data;
    }
);

const adminCustomersSlice = createSlice({
    name: "adminCustomers",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchAllCustomers.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(fetchAllCustomers.fulfilled, (state, action) => {
                state.isLoading = false;
                state.customerList = action.payload.data;
            })
            .addCase(fetchAllCustomers.rejected, (state) => {
                state.isLoading = false;
                state.customerList = [];
            });
    },
});

export default adminCustomersSlice.reducer;
