"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";

import { loginAdmin } from "@/lib/api";

export default function AdminLogin() {
  const router =
    useRouter();

  const [username, setUsername] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handleLogin =
    async () => {
      try {
        setLoading(true);

       const data =
            await loginAdmin(
                username,
                email,
                password
            );

            localStorage.setItem(
            "admin-token",
            data.token
            );

            localStorage.setItem(
            "admin-user",
            JSON.stringify(data)
            );

            router.push(
            "/admin/orders"
        );
      } catch (error) {
        alert(
          error.message ||
            "Login failed"
        );
      } finally {
        setLoading(false);
      }
    };

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent:
          "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "420px",
          padding: "30px",
          border:
            "1px solid var(--border)",
          borderRadius: "20px",
          background:
            "var(--surface)",
          boxShadow:
            "var(--shadow)",
        }}
      >
        <h1
          style={{
            marginBottom:
              "20px",
          }}
        >
          Admin Login
        </h1>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) =>
            setUsername(
              e.target.value
            )
          }
          style={{
            width: "100%",
            padding: "14px",
            marginBottom:
              "15px",
          }}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(
              e.target.value
            )
          }
          style={{
            width: "100%",
            padding: "14px",
            marginBottom:
              "15px",
          }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
          style={{
            width: "100%",
            padding: "14px",
            marginBottom:
              "15px",
          }}
        />

        <button
          onClick={handleLogin}
          disabled={loading}
          style={{
            width: "100%",
            padding: "14px",
            cursor: "pointer",
          }}
        >
          {loading
            ? "Logging in..."
            : "Login"}
        </button>
      </div>
    </main>
  );
}