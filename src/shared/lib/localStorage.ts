// файл для работы с localStorage: константы и функции-утилиты
// в большом проекте константы можно было бы вынести в отдельный файл в папке config;

// константа с ключом, по которому будет храниться токен авторизации в LS
export const LS_ACCESS_TOKEN_KEY = 'accessToken';

export function getFromLS(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function setToLS(key: string, value: string): void {
  localStorage.setItem(key, value);
}

export function removeFromLS(key: string): void {
  localStorage.removeItem(key);
}


