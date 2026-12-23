// Публичный API авторизации. Отсюда страницы смогут импортировать хуки и необходимые типы.

export {
  useLoginMutation,
  useRegisterMutation,
  useLazyLogoutQuery,
  useLazyRefreshQuery,
} from "./api/authApi.ts";

export type { SignUp, Auth } from "./model/types.ts"