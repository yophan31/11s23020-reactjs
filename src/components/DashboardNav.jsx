import React from "react";
import { Link, useLocation } from "react-router-dom";

const navItems = [
  { to: "/dashboard", label: "Beranda" },
  { to: "/profile", label: "Profil" },
  { to: "/linktree", label: "LinkTree" },
  { to: "/settings", label: "Pengaturan" },
];

const DashboardNav = () => {
  const location = useLocation();

  return (
    <nav
      style={{
        // Gaya untuk Navigasi Samping (Sidebar)
        background: "#e0e0e0", 
        padding: "24px 16px", // Padding vertikal lebih besar
        width: "200px", // Lebar sidebar
        height: "100vh", // Mengisi seluruh tinggi viewport
        position: "fixed", // Membuat sidebar tetap di tempatnya saat konten lain di-scroll
        top: 0,
        left: 0,
        boxShadow: "2px 0 8px rgba(0,0,0,0.05)",
        display: "flex",
        flexDirection: "column", // PENTING: Mengubah tata letak menjadi vertikal
        gap: "12px", // Jarak antara item navigasi
        fontWeight: "bold",
      }}
    >
      {navItems.map((item) => (
        <Link
          key={item.to}
          to={item.to}
          style={{
            color: location.pathname === item.to ? "#555" : "#333",
            textDecoration: "none",
            background: location.pathname === item.to ? "#f5f5f5" : "transparent", 
            padding: "10px 16px", // Menyesuaikan padding
            borderRadius: "8px",
            transition: "background 0.2s",
            display: "block", // PENTING: Membuat Link mengisi lebar yang tersedia
          }}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
};

export default DashboardNav;