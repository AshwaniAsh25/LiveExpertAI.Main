import { configureStore } from '@reduxjs/toolkit';
import authReducer from '@/features/auth/authSlice';
import chatReducer from '@/features/chat/chatSlice';
import { authApi } from '@/features/auth/authApi';

export const store = configureStore({
    reducer: {
        auth: authReducer,
        chat: chatReducer,
        [authApi.reducerPath]: authApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(authApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
