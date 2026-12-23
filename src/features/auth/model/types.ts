// Типы аргументов и ответов для запросов входа, регистрации и выхода.
interface User {
  id: string;
  username: string;
}

// тип данных, отправляемых при авторизации
export interface Auth {
  username: string,
  password: string

}

// тип данных, отправляемых при регистрации
export interface SignUp {
  username: string,
  password: string,
  email: string,
  phone: string
}



export interface GetAuthResponse {
  access_token: string;
  user: User
}