import React from "react";
import { Link } from "react-router-dom";

export default function Layout({ user, onLogout, children }) {
  return (
    <div className="layout">
      <header className="header">
        <div className="logo">ALMAS</div>
        <nav>
          {user ? (
            <>
              {user.role === "admin" ? (
                <>
                  <Link to="/admin">Dashboard</Link>
                  <Link to="/admin/users">Users</Link>
                  <Link to="/admin/wallet">Wallet</Link>
                  <Link to="/admin/trades">Trades</Link>
                </>
              ) : (
                <>
                  <Link to="/">Dashboard</Link>
                  <Link to="/trade">Trade</Link>
                  <Link to="/history">History</Link>
                  <Link to="/profile">Profile</Link>
                </>
              )}
              <button onClick={onLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup">Signup</Link>
            </>
          )}
        </nav>
      </header>
      <main className="main">{children}</main>
    </div>
  );
}