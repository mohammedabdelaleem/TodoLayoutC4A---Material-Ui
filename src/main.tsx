import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "bootstrap/dist/css/bootstrap.min.css";

import App from "./App.tsx";
import {
  BrowserRouter,
  Route,
  Routes,
} from "react-router/internal/react-server-client";
import Layout from "./components/layout/Layout.tsx";
import AccessDenied from "./pages/AccessDenied.tsx";
import NotFound from "./pages/NotFound.tsx";
import Create from "./pages/Create.tsx";
import Profile from "./pages/Profile.tsx";
import Settings from "./pages/Settings.tsx";
import Logout from "./pages/Logout.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<App />} />
          <Route path="create" element={<Create />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
          <Route path="logout" element={<Logout />} />
        </Route>
        <Route path="*" element={<NotFound />} />
        <Route path="/403" element={<AccessDenied />} />{" "}
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
