import { useSelector, useDispatch } from "react-redux";
import { logout } from "../SessionManagement/authSlice";
import { useNavigate, Outlet } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "../ComponentCss/Navbar.css";

const Navbar = () => {
  const { user } = useSelector((u) => u.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
    const { i18n, t } = useTranslation();
      const isMarathi = i18n.language === "mr";
  const handleLogout = async () => {
    try {
      await fetch("http://localhost:8181/auth/v1/logout", {
        method: "POST",
        credentials: "include",
      });
    } catch (err) {
      console.error(err);
    }
    dispatch(logout());
    navigate("/");
  };
  // console.log(user);
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-3">
        <div className="container-fluid">
          <div className="navbar-nav me-auto">
            <span className="nav-link active">{t("operation")}</span>

            <div className="nav-item dropdown">
              <span className="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown">
                {t("master")}
              </span>
              <ul className="dropdown-menu">
                <li>
                  <button className="dropdown-item" onClick={() => navigate("/customer-master")}>
                    {t("customerMaster")}
                  </button>
                </li>
              </ul>
            </div>

            <div className="nav-item dropdown">
              <span className="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown">
                {t("systemTools")}
              </span>
              <ul className="dropdown-menu">
                <li className="dropdown-submenu">
                  <button className="dropdown-item dropdown-toggle">{t("user")}</button>
                  <ul className="dropdown-menu">
                    <li>
                      <button className="dropdown-item" onClick={() => navigate("/add-user")} disabled={localStorage.getItem("role").toUpperCase()!=="A" && localStorage.getItem("role").toUpperCase()!=="O"} >
                        {t("addUser")}
                      </button>
                    </li>
                  </ul>
                </li>
              </ul>
            </div>

            <div className="nav-item dropdown">
              <span className="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown">
                {t("controls")}
              </span>
              <ul className="dropdown-menu">
                <li>
                  <button className="dropdown-item" onClick={handleLogout}>
                    {t("logout")}
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="text-white fw-bold">
            <label className={isMarathi ? "shivaji-font" : ""}>{t("hello")} , {user?.userName}</label>
            
          </div>
        </div>
      </nav>

      <Outlet />
    </>
  );
};
export default Navbar;
