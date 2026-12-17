import {createBrowserRouter, redirect} from "react-router-dom";
import {AuthLayout} from "@/app/layouts/AuthLayout.tsx";
import {LoginPage} from "@/pages/login";
import {RegistrationPage} from "@/pages/registration";
import {ForgotPasswordPage} from "@/pages/forgotPassword";
import {ProfilePage} from "@/pages/profile";
import {NotFound} from "@/pages/notFound";

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AuthLayout />,
    children: [
      {
        index: true,
        loader: () => redirect('/login')
      },
      {
        path: 'login',
        element: <LoginPage />
      },
      {
        path: 'registration',
        element: <RegistrationPage />
      },
      {
        path: 'forgot-password',
        element: <ForgotPasswordPage />
      },

    ]
  },
  {
    path: 'profile',
    element: <ProfilePage /> // здесь нужно дописать protected route
  },
  {
    path: '*',
    element: <NotFound />
  }
])