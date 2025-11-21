import React from "react";
import { Routes, Route } from "react-router-dom";
import { useAuth } from "./hooks/useAuth";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import UserDashboard from "./pages/UserDashboard";
import TradeInterface from "./pages/TradeInterface";
import TradesHistory from "./pages/TradesHistory";
import Profile from "./pages/Profile";
import AdminDashboard from "./pages/AdminDashboard";
import AdminUsers from "./pages/AdminUsers";
import AdminWallet from "./pages/AdminWallet";
import AdminTrades from "./pages/AdminTrades";

export default function App() {
  const auth = useAuth();
  const { user, logout, setUser } = auth;

  return (
    <Layout user={user} onLogout={logout}>
      <Routes>
        <Route
          path="/"
          element={
            <ProtectedRoute user={user}>
              <UserDashboard user={user} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/trade"
          element={
            <ProtectedRoute user={user}>
              <TradeInterface />
            </ProtectedRoute>
          }
        />
        <Route
          path="/history"
          element={
            <ProtectedRoute user={user}>
              <TradesHistory />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute user={user}>
              <Profile user={user} setUser={setUser} />
            </ProtectedRoute>
          }
        />

        {/* Admin */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute user={user} adminOnly>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute user={user} adminOnly>
              <AdminUsers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/wallet"
          element={
            <ProtectedRoute user={user} adminOnly>
              <AdminWallet />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/trades"
          element={
            <ProtectedRoute user={user} adminOnly>
              <AdminTrades />
            </ProtectedRoute>
          }
        />

        {/* Auth */}
        <Route path="/login" element={<Login auth={auth} />} />
        <Route path="/signup" element={<Signup auth={auth} />} />
      </Routes>
    </Layout>
  );
}