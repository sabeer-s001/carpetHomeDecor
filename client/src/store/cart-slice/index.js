import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
    cartItems: [],
    cartId: null,
    totalAmount: 0,
    totalQuantity: 0,
    isLoading: false,
};


export const addToCart = createAsyncThunk(
    "cart/addToCart",
    async ({ userId, productId, quantity }, { rejectWithValue }) => {
        try {
            const response = await axios.post(
                `${import.meta.env.VITE_API_URL}/shop/cart/add`,
                {
                    userId,
                    productId,
                    quantity,
                },
                {
                    withCredentials: true,
                }
            );
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data || { message: "Something went wrong" });
        }
    }
);

export const fetchCartItems = createAsyncThunk(
    "cart/fetchCartItems",
    async (userId, { rejectWithValue }) => {
        try {
            const response = await axios.get(
                `${import.meta.env.VITE_API_URL}/shop/cart/get/${userId}`,
                {
                    withCredentials: true,
                }
            );
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data || { message: "Something went wrong" });
        }
    }
);

export const deleteCartItem = createAsyncThunk(
    "cart/deleteCartItem",
    async ({ userId, productId }, { rejectWithValue }) => {
        try {
            const response = await axios.delete(
                `${import.meta.env.VITE_API_URL}/shop/cart/${userId}/${productId}`,
                {
                    withCredentials: true,
                }
            );
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data || { message: "Something went wrong" });
        }
    }
);

export const updateCartQuantity = createAsyncThunk(
    "cart/updateCartQuantity",
    async ({ userId, productId, quantity }, { rejectWithValue }) => {
        try {
            const response = await axios.put(
                `${import.meta.env.VITE_API_URL}/shop/cart/update-cart`,
                {
                    userId,
                    productId,
                    quantity,
                },
                {
                    withCredentials: true,
                }
            );
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data || { message: "Something went wrong" });
        }
    }
);

const shoppingCartSlice = createSlice({
    name: "shoppingCart",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(addToCart.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(addToCart.fulfilled, (state, action) => {
                state.isLoading = false;
                state.cartItems = action.payload?.data?.items || [];
                state.cartId = action.payload?.data?._id || null;
                state.totalQuantity = state.cartItems.reduce((acc, item) => acc + (item.quantity || 0), 0);
                state.totalAmount = state.cartItems.reduce((acc, item) => {
                    const price = item.salePrice > 0 ? item.salePrice : item.price;
                    return acc + (price || 0) * (item.quantity || 0);
                }, 0);
            })
            .addCase(addToCart.rejected, (state) => {
                state.isLoading = false;
            })
            .addCase(fetchCartItems.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(fetchCartItems.fulfilled, (state, action) => {
                state.isLoading = false;
                state.cartItems = action.payload?.data?.items || [];
                state.cartId = action.payload?.data?._id || null;
                state.totalQuantity = state.cartItems.reduce((acc, item) => acc + (item.quantity || 0), 0);
                state.totalAmount = state.cartItems.reduce((acc, item) => {
                    const price = item.salePrice > 0 ? item.salePrice : item.price;
                    return acc + (price || 0) * (item.quantity || 0);
                }, 0);
            })
            .addCase(fetchCartItems.rejected, (state) => {
                state.isLoading = false;
            })
            .addCase(updateCartQuantity.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(updateCartQuantity.fulfilled, (state, action) => {
                state.isLoading = false;
                state.cartItems = action.payload?.data?.items || [];
                state.cartId = action.payload?.data?._id || null;
                state.totalQuantity = state.cartItems.reduce((acc, item) => acc + (item.quantity || 0), 0);
                state.totalAmount = state.cartItems.reduce((acc, item) => {
                    const price = item.salePrice > 0 ? item.salePrice : item.price;
                    return acc + (price || 0) * (item.quantity || 0);
                }, 0);
            })
            .addCase(updateCartQuantity.rejected, (state) => {
                state.isLoading = false;
            })
            .addCase(deleteCartItem.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(deleteCartItem.fulfilled, (state, action) => {
                state.isLoading = false;
                state.cartItems = action.payload?.data?.items || [];
                state.cartId = action.payload?.data?._id || null;
                state.totalQuantity = state.cartItems.reduce((acc, item) => acc + (item.quantity || 0), 0);
                state.totalAmount = state.cartItems.reduce((acc, item) => {
                    const price = item.salePrice > 0 ? item.salePrice : item.price;
                    return acc + (price || 0) * (item.quantity || 0);
                }, 0);
            })
            .addCase(deleteCartItem.rejected, (state) => {
                state.isLoading = false;
            });

    },
});

export default shoppingCartSlice.reducer;

