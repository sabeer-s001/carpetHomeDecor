import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./auth-slice";
import adminProductsReducer from "./admin-slice/products-slice";
import adminOrderReducer from "./admin-slice/order-slice";
import adminCustomersReducer from "./admin-slice/customers-slice";
import cartReducer from "./cart-slice";
import shopReducer from "./shop-slice";
import orderReducer from "./order-slice";
import addressReducer from "./shop-slice/address-slice";

const store = configureStore({
    reducer: {
        auth: authReducer,
        adminProducts: adminProductsReducer,
        adminOrder: adminOrderReducer,
        adminCustomers: adminCustomersReducer,
        cart: cartReducer,
        shop: shopReducer,
        order: orderReducer,
        address: addressReducer,
    },
    devTools: process.env.NODE_ENV !== "production",
});


export default store;
