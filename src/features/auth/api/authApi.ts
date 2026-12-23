// Расширение baseApi через injectEndpoints. Здесь будут запросы входа, регистрации и выхода.
import {baseApi} from "@/shared/api";
import {LS_ACCESS_TOKEN_KEY, removeFromLS, setToLS} from "@/shared/lib/localStorage.ts";
import type {GetAuthResponse, Auth, SignUp} from "@/features/auth/model/types.ts";

export const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    // Эндпоинт для _авторизации
    // отправляем логин/пароль, получаем токен и данные юзера
    login: build.mutation<GetAuthResponse, Auth>({
      query: (auth) => ({
        url: 'auth/login',
        method: 'POST',
        body: auth,
      }),
      async onQueryStarted(_, { queryFulfilled }) {
        try {
          // сохраняем пришедший токен
          const result = await queryFulfilled;
          setToLS(LS_ACCESS_TOKEN_KEY, result.data.access_token);
          //const typedExtra = extra as ExtraArgument;
          //typedExtra.navigate('/');
        } catch (error) {
          console.error(error);
        }
      },
    }),
    // Эндпоинт для _регистрации
    // отправляем данные с формы регистрации, получаем токен и данные юзера
    register: build.mutation<GetAuthResponse, SignUp>({
      query: (registration) => ({
        url: 'auth/signUp',
        method: 'POST',
        body: registration,
      }),
      async onQueryStarted(_, { queryFulfilled }) {
        try {
          const result = await queryFulfilled;
          setToLS(LS_ACCESS_TOKEN_KEY, result.data.access_token);
          //const typedExtra = extra as ExtraArgument;
          //typedExtra.navigate('/');
        } catch (error) {
          console.error(error);
        }
      },
    }),
    // Эндпоинт для _выхода из акк
    logout: build.query<void, void>({
      query: () => 'auth/logout',
      async onQueryStarted(_, { queryFulfilled, dispatch }) {
        try {
          await queryFulfilled;
          removeFromLS(LS_ACCESS_TOKEN_KEY);
          //const typedExtra = extra as ExtraArgument;
          //typedExtra.navigate(ROUTES.auth.login.page);
          dispatch(baseApi.util.resetApiState());
        } catch (error) {
          console.error(error);
        }
      },
    }),
    refresh: build.query<GetAuthResponse, void>({
      query: () => 'auth/refresh',
      async onQueryStarted(_, { queryFulfilled }) {
        try {
          const result = await queryFulfilled;
          setToLS(LS_ACCESS_TOKEN_KEY, result.data.access_token);
        } catch (error) {
          console.error(error);
          removeFromLS(LS_ACCESS_TOKEN_KEY);
          //const typedExtra = extra as ExtraArgument;
          //typedExtra.navigate(ROUTES.auth.login.page);
        }
      },
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useLazyLogoutQuery,
  useLazyRefreshQuery,
} = authApi;
