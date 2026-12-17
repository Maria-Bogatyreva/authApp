import {Outlet} from "react-router-dom";

export const AuthLayout = () => {
  return (
    <>
      <div>Layout</div>
      <Outlet />
      <div>Layout</div>
    </>

  )
}
