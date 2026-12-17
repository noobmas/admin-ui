import PropTypes from "prop-types";
import Logo from "../Elements/Logo.jsx";
import NotificationsIcon from "@mui/icons-material/Notifications";
import Icon from "../Elements/Icons.jsx";
import Input from "../Elements/Input.jsx";
import { NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../../context/themeContext.jsx";
import { AuthContext } from "../../context/authContext.jsx";
import { logoutService } from "../../services/authService.jsx";

const menu = [
  { id: 1, name: "Overview", icon: <Icon.Overview />, link: "/" },
  { id: 2, name: "Balances", icon: <Icon.Balance />, link: "/balance" },
  {
    id: 3,
    name: "Transactions",
    icon: <Icon.Transaction />,
    link: "/transaction",
  },
  { id: 4, name: "Bills", icon: <Icon.Bill />, link: "/bill" },
  { id: 5, name: "Expenses", icon: <Icon.Expense />, link: "/expense" },
  { id: 6, name: "Goals", icon: <Icon.Goal />, link: "/goal" },
  { id: 7, name: "Settings", icon: <Icon.Setting />, link: "/setting" },
];


function MainLayout(props) {
  const { children } = props;
  const themes = [
    { name: "theme-green", bgcolor: "bg-[#299D91]", color: "#299D91" },
    { name: "theme-blue", bgcolor: "bg-[#1E90FF]", color: "#1E90FF" },
    { name: "theme-purple", bgcolor: "bg-[#6A5ACD]", color: "#6A5ACD" },
    { name: "theme-pink", bgcolor: "bg-[#DB7093]", color: "#DB7093" },
    { name: "theme-brown", bgcolor: "bg-[#8B4513]", color: "#8B4513" },
  ];
  const { theme, setTheme } = useContext(ThemeContext);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutService();
      logout();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Gagal melakukan logout:", error);

      if (error.status === 401) {
        logout();
        navigate("/login", { replace: true });
      }
    }
  };

  if (import.meta.env.DEV) {
    console.log(user);
  }

  return (
    <div className={`flex min-h-screen ${theme.name}`}>
      <aside className="flex w-16 flex-col justify-between bg-defaultBlack px-1 py-12 text-special-bg2 sm:w-56 sm:px-10">
        <div>
          <div className="mb-8 flex justify-center sm:justify-start">
            <Logo variant="secondary" />
          </div>
          <nav aria-label="Main navigation">
            {menu.map((item) => (
              <NavLink
                key={item.id}
                to={item.link}
                className={({ isActive }) =>
                  `flex rounded-md px-4 py-3 hover:scale-105 hover:font-bold hover:text-white ${
                    isActive
                      ? "bg-primary font-bold text-white"
                      : "hover:bg-special-bg3"
                  }`
                }
              >
                <div className="mx-auto sm:mx-0">{item.icon}</div>
                <div className="ms-3 hidden sm:block">{item.name}</div>
              </NavLink>
            ))}
          </nav>
        </div>

        <div>
          <div
            className="mb-6 flex flex-col items-center sm:items-start"
            role="group"
            aria-label="Pilih tema warna"
          >
            <span className="mb-1 text-[10px] leading-none text-special-bg2">
              Themes
            </span>
            <div className="flex flex-col items-center gap-2 sm:flex-row">
              {themes.map((option) => (
                <button
                  key={option.name}
                  type="button"
                  className={`mb-2 h-6 w-6 cursor-pointer rounded-md sm:mb-0 ${option.bgcolor} focus-visible:outline focus-visible:outline-2 focus-visible:outline-white`}
                  style={{ backgroundColor: option.color }}
                  aria-label={`Pilih ${option.name.replace("theme-", "")}`}
                  aria-pressed={theme.name === option.name}
                  onClick={() => setTheme(option)}
                />
              ))}
            </div>
          </div>
          <button
            type="button"
            className="block w-full text-left"
            onClick={handleLogout}
          >
            <div className="flex w-full rounded-md bg-special-bg3 px-4 py-3 text-white">
              <div className="mx-auto text-primary sm:mx-0">
                <Icon.Logout size={20} aria-hidden="true" />
              </div>
              <div className="ms-3 hidden sm:block">Logout</div>
            </div>
          </button>
          <div className="my-10 border-b border-special-bg" />
          <div className="flex items-center justify-between sm:-mx-7 sm:grid sm:grid-cols-[36px_minmax(0,1fr)_24px] sm:gap-2">
            <div>Avatar</div>
            <div className="hidden sm:block">
              <div>{user?.name ?? "User"}</div>
              <div>View Profile</div>
            </div>
            <div className="hidden justify-end sm:flex">
              <Icon.Detail size={15} aria-hidden="true" />
            </div>
          </div>
        </div>
      </aside>

      <div className="flex flex-1 flex-col bg-special-mainBg">
        <header className="flex items-center justify-between border-b border-gray-05 px-6 py-7">
          <div className="flex items-center">
            <div className="me-6 text-2xl font-bold text-defaultBlack">
              {user?.name ?? "User"}
            </div>
            <div className="flex items-center text-gray-03">
              <Icon.ChevronRight size={20} aria-hidden="true" />
              <span>May 19, 2023</span>
            </div>
          </div>
          <div className="flex items-center">
            <div className="me-10">
              <NotificationsIcon
                className="scale-110 text-primary"
                aria-label="Notifications"
              />
            </div>
            <div className="w-40">
              <Input
                type="search"
                aria-label="Search"
                backgroundColor="bg-white"
                border="border-white"
              />
            </div>
          </div>
        </header>
        <main className="flex-1 px-6 py-4">{children}</main>
      </div>
    </div>
  );
}

MainLayout.propTypes = {
  children: PropTypes.node.isRequired,
};

export default MainLayout;