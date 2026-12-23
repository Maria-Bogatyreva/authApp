// Тип ответа /auth/refresh для обновления токена без импорта типов из features.

export interface RefreshResult  {
  access_token: string;
}
