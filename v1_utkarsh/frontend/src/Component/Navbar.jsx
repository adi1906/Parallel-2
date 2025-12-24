import { useSelector, useDispatch } from "react-redux";
import { logout } from "../SessionManagement/authSlice";
import { useNavigate, Outlet } from "react-router-dom";

const Navbar = () => {
  const { user } = useSelector((u) => u.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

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

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-3">
        <div className="container-fluid">
          <div className="navbar-nav me-auto">
            <span className="nav-link active">Operation</span>

            <div className="nav-item dropdown">
              <span className="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown">
                Master
              </span>
              <ul className="dropdown-menu">
                <li>
                  <button
                    className="dropdown-item"
                    onClick={() => navigate("/customer-master")}
                  >
                    Customer Master
                  </button>
                </li>
              </ul>
            </div>
            <div className="nav-item dropdown">
              <span
                className="nav-link dropdown-toggle"
                role="button"
                data-bs-toggle="dropdown"
              >
                System Tools
              </span>

              <ul className="dropdown-menu">
                <li className="dropdown-submenu">
                  <button className="dropdown-item dropdown-toggle">
                    User
                  </button>

                  <ul className="dropdown-menu">
                    <li>
                      <button className="dropdown-item"  onClick={()=>navigate("/add-user")}>
                        Add User
                      </button>
                    </li>
                  </ul>
                </li>
              </ul>
            </div>

            <div className="nav-item dropdown">
              <span className="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown">
                Controls
              </span>
              <ul className="dropdown-menu">
                <li>
                  <button className="dropdown-item" onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="text-white fw-bold">
            Hello, {user?.userName}
          </div>
        </div>
      </nav>

      {/* 🔽 Nested protected routes render here */}
      <Outlet />
    </>
  );
};

export default Navbar;
