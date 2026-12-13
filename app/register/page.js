"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import "./register.css";

const API = process.env.NEXT_PUBLIC_API_URL;

function RegisterForm() {
  const searchParams = useSearchParams();
  const [name, setName] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const prefill = searchParams.get("name");
    if (prefill) setName(prefill);
  }, [searchParams]);

  async function handleRegister(e) {
    e.preventDefault();
    const trimmed = name.trim().toLowerCase();
    if (!trimmed) return;

    setStatus("loading");
    setMsg("Checking username availability..."); 

    try {
      const res = await fetch(`${API}/api/names/check?name=${encodeURIComponent(trimmed)}`, {
      method: "POST",
    })

      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setMsg(`"${trimmed}" is available and now registered for you.`);
        setName("");
      } else {
        setStatus("error");
        setMsg(data.error || `"${trimmed}" is already taken.`);
      }
    } catch(err) {
      setStatus("error");
      setMsg("Could not reach the server");
    }
  }

  return (
    <div className="page">
      <div className="card">

        <div className="header">
          <span className="pill">BloomSearch Registry</span>
          <h1 className="title">Claim Your Username</h1>
        </div>

        <form onSubmit={handleRegister} className="form">
          <label className="label" htmlFor="username">
            Username
          </label>
          <div className="inputWrapper">
           
            <input
              id="username"
              type="text"
              value={name}
              placeholder="Enter a username"
              autoComplete="off"
              onChange={(e) => {
                setName(e.target.value);
                if (status !== "idle") setStatus("idle");
              }}
              className="input"
              required
            />
          </div>

          <button
            type="submit"
            disabled={status === "loading" || !name.trim()}
            className="button"
          >
            {status === "loading" ? "Registering..." : "Register Username"}
          </button>
        </form>

        {status !== "idle" && (
          <div className={`alert ${status}`}>{msg}</div>
        )}
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="page">Loading...</div>}>
      <RegisterForm />
    </Suspense>
  );
}