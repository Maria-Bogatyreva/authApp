// Общий экземпляр RTK Query с baseQueryWithReauth. Конкретные эндпоинты подключаются через injectEndpoints.

import {type BaseQueryFn, createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";
import {getFromLS, LS_ACCESS_TOKEN_KEY, removeFromLS, setToLS} from "@/shared/lib/localStorage.ts";
import type {RefreshResult} from "@/shared/api/types.ts";

const baseQuery = fetchBaseQuery({
  baseUrl: '/api',
  credentials: 'include',
  prepareHeaders: (headers) => {
    const accessToken = getFromLS(LS_ACCESS_TOKEN_KEY);

    if (accessToken) {
      headers.set('Authorization', `Bearer ${accessToken}`);
    }

    return headers;
  },
});

const baseQueryWithReAuth: BaseQueryFn = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);

  // Если с бэка пришел код ответа 401, значит токен истек
  if (result.error?.status === 401) {
    // Еще раз запрос: пытаемся обновить токен
   const refreshResult = await baseQuery('auth/refresh', api, extraOptions);
   const data = refreshResult.data as RefreshResult;

   if (data) {
     setToLS(LS_ACCESS_TOKEN_KEY, data.access_token);
     // Повторяем исходный запрос с новым токеном
     result = await baseQuery(args, api, extraOptions)
   } else {
     removeFromLS(LS_ACCESS_TOKEN_KEY);
     //api.dispatch(logout());
   }
  }

  return result;
};

// Создание общего экземпляра RTK Query
export const baseApi = createApi({
  //tagTypes: Object.values(ApiTags), //инвалидация тегов, пока убрала
  reducerPath: 'api',
  baseQuery: baseQueryWithReAuth,
  endpoints: () => ({}),
});

