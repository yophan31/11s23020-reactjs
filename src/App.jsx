import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";

// === Auth ===
const LoginPage = lazy(() => import("./features/auth/pages/LoginPage"));
const RegisterPage = lazy(() => import("./features/auth/pages/RegisterPage"));
const AuthLayout = lazy(() => import("./features/auth/layouts/AuthLayout"));

// === Link Trees ===
const LinkTreeLayout = lazy(() => import("./features/linktrees/layouts/LinkTreeLayout"));
const LinkTreeListPage = lazy(() => import("./features/linktrees/pages/LinkTreeListPage"));
const LinkTreeDetailPage = lazy(() => import("./features/linktrees/pages/LinkTreeDetailPage"));

function App() {
  return (
    <Suspense
      fallback={
        <div className="mt-5 text-center">
          <div className="mb-3">
            <img
              src="/logo.png"
              alt="logo"
              style={{ width: "126px", height: "126px" }}
            />
          </div>
          <div
            className="spinner-border text-primary"
            style={{ width: "48px", height: "48px" }}
            role="status"
          >
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      }
    >
      <Routes>
        {/* Auth */}
        <Route path="auth" element={<AuthLayout />}>
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
        </Route>

        {/* Link Trees */}
        <Route path="/" element={<LinkTreeLayout />}>
          <Route index element={<LinkTreeListPage />} />
          <Route path="linktrees" element={<LinkTreeListPage />} />
          <Route path="linktrees/:linkTreeId" element={<LinkTreeDetailPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
