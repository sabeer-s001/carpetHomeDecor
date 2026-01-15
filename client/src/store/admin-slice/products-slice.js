import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
    isLoading: false,
    productList: [],
};

export const addNewProduct = createAsyncThunk(
    "/admin/addnewproduct",
    async (formData) => {
        const result = await axios.post(
            `${import.meta.env.VITE_API_URL}/admin/products/add`,
            formData,
            {
                withCredentials: true,
                headers: {
                    "Content-Type": "application/json",
                },
            }
        );

        return result?.data;
    }
);

export const fetchAllProducts = createAsyncThunk(
    "/admin/fetchallproducts",
    async () => {
        const result = await axios.get(
            `${import.meta.env.VITE_API_URL}/admin/products/get`,
            {
                withCredentials: true,
            }
        );

        return result?.data;
    }
);

export const editProduct = createAsyncThunk(
    "/admin/editproduct",
    async ({ id, formData }) => {
        const result = await axios.put(
            `${import.meta.env.VITE_API_URL}/admin/products/edit/${id}`,
            formData,
            {
                withCredentials: true,
                headers: {
                    "Content-Type": "application/json",
                },
            }
        );

        return result?.data;
    }
);

export const deleteProduct = createAsyncThunk(
    "/admin/deleteproduct",
    async (id) => {
        const result = await axios.delete(
            `${import.meta.env.VITE_API_URL}/admin/products/delete/${id}`,
            {
                withCredentials: true,
            }
        );

        return result?.data;
    }
);

const AdminProductsSlice = createSlice({
    name: "adminProducts",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchAllProducts.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(fetchAllProducts.fulfilled, (state, action) => {
                state.isLoading = false;
                state.productList = action.payload.data;
            })
            .addCase(fetchAllProducts.rejected, (state, action) => {
                state.isLoading = false;
                state.productList = [];
            });
    },
});

export default AdminProductsSlice.reducer;
