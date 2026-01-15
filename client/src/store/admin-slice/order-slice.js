import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
    orderList: [],
    orderDetails: null,
};

export const getAllOrdersForAdmin = createAsyncThunk(
    "/admin/getallorders",
    async () => {
        const response = await axios.get(
            `${import.meta.env.VITE_API_URL}/admin/orders/get`,
            {
                withCredentials: true,
            }
        );

        return response.data;
    }
);

export const getOrderDetailsForAdmin = createAsyncThunk(
    "/admin/getorderdetails",
    async (id) => {
        const response = await axios.get(
            `${import.meta.env.VITE_API_URL}/admin/orders/details/${id}`,
            {
                withCredentials: true,
            }
        );

        return response.data;
    }
);

export const updateOrderStatus = createAsyncThunk(
    "/admin/updateorderstatus",
    async ({ id, orderStatus }) => {
        const response = await axios.put(
            `${import.meta.env.VITE_API_URL}/admin/orders/update/${id}`,
            {
                orderStatus,
            },
            {
                withCredentials: true,
            }
        );

        return response.data;
    }
);

const adminOrderSlice = createSlice({
    name: "adminOrder",
    initialState,
    reducers: {
        resetOrderDetails: (state) => {
            state.orderDetails = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getAllOrdersForAdmin.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(getAllOrdersForAdmin.fulfilled, (state, action) => {
                state.isLoading = false;
                state.orderList = action.payload.data;
            })
            .addCase(getAllOrdersForAdmin.rejected, (state) => {
                state.isLoading = false;
                state.orderList = [];
            })
            .addCase(getOrderDetailsForAdmin.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(getOrderDetailsForAdmin.fulfilled, (state, action) => {
                state.isLoading = false;
                state.orderDetails = action.payload.data;
            })
            .addCase(getOrderDetailsForAdmin.rejected, (state) => {
                state.isLoading = false;
                state.orderDetails = null;
            });
    },
});

export const { resetOrderDetails } = adminOrderSlice.actions;

export default adminOrderSlice.reducer;
