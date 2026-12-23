// Настройка Redux Store, подключение редьюсера и middleware RTK Query.

import { configureStore } from '@reduxjs/toolkit';
import { baseApi } from '@/shared/api';

export const store = configureStore({
  reducer: {
    [baseApi.reducerPath]: baseApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(baseApi.middleware),
});