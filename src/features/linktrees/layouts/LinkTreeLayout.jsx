import { useDispatch, useSelector } from "react-redux";
import { Outlet, useNavigate } from "react-router-dom";
import apiHelper from "../../../helpers/apiHelper";
import { asyncSetProfile, setIsProfile } from "../../users/states/action";
import { useEffect } from "react";
import NavbarComponent from "../components/NavbarComponent";
import SidebarComponent from "../components/SidebarComponent";

function LinkTreeLayout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const profile = useSelector((state) => state.profile);
  const isProfile = useSelector((state) => state.isProfile);

  // 1️⃣ Jalankan sekali saat pertama kali layout dirender
  useEffect(() => {
    const authToken = apiHelper.getAccessToken();
    if (authToken) {
      dispatch(asyncSetProfile());
    } else {
      navigate("/auth/login");
    }
    // eslint-disable-next-line
  }, []);

  // 2️⃣ Cek status profil setelah diambil
  useEffect(() => {
    if (isProfile) {
      dispatch(setIsProfile(false));

      if (!profile) {
        apiHelper.putAccessToken("");
        navigate("/auth/login");
      }
    }
    // eslint-disable-next-line
  }, [isProfile]);

  // 🔐 Fungsi Logout
  function handleLogout() {
    apiHelper.putAccessToken("");
    navigate("/auth/login");
  }

  // Jangan render apa-apa sebelum profil didapatkan
  if (!profile) return null;

  return (
    <div className="app-layout d-flex flex-row">
      {/* Sidebar tetap di sisi kiri */}
      <SidebarComponent />

      {/* Konten utama */}
      <div className="flex-grow-1 d-flex flex-column" style={{ minHeight: "100vh" }}>
        {/* Navbar di atas */}
        <NavbarComponent profile={profile} handleLogout={handleLogout} />

        {/* Area konten dinamis (Outlet akan menampilkan LinkTreeListPage / DetailPage) */}
        <main className="p-4 bg-dark text-light flex-grow-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default LinkTreeLayout;
