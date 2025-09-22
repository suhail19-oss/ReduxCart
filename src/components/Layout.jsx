import { Outlet } from "react-router-dom";
import NavbarScroll from "./Navbar";
import { Provider } from "react-redux";
import store from "../store/store";
function Layout() {
  return (
    <>
      <Provider store={store}>
        <NavbarScroll />

        <main>
          <Outlet />
        </main>
      </Provider>
    </>
  );
}

export default Layout;
