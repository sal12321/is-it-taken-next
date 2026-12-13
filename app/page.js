"use client";
import { useState } from "react";

const API = "http://localhost:8080/api/names";

export default function Home() {
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const [available, setAvailable] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleCheck(e) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;

    setLoading(true);
    setMsg("Checking...");

    try {
      const res = await fetch(`${API}/check?name=${encodeURIComponent(trimmed)}`);
      if (!res.ok) throw new Error("Server error");

      const data = await res.json();
      // Handles both boolean (`true`) and object (`{ available: true }`) responses
      const isFree = typeof data === "boolean" ? data : data.available;

      setAvailable(isFree);
      setMsg(
        isFree
          ? `✓ "${trimmed}" is available!`
          : `✗ "${trimmed}" is already taken.`
      );
    } catch (err) {
      setAvailable(null);
      setMsg("Error connecting to server.");
    } finally {
      setLoading(false);
    }
  }

  async function handleRegister() {
    const trimmed = name.trim();
    if (!trimmed || !available) return;

    setLoading(true);
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: trimmed }),
      });

      if (res.ok) {
        setMsg(`🎉 "${trimmed}" has been registered!`);
        setName("");
        setAvailable(null);
      } else {
        setMsg(`Could not register "${trimmed}".`);
      }
    } catch (err) {
      setMsg("Error registering username.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <form className="formBox" onSubmit={handleCheck}>
        <input
          type="text"
          value={name}
          placeholder="Enter a username..."
          onChange={(e) => {
            setName(e.target.value);
            setAvailable(null); // Reset availability when input changes
            setMsg("");
          }}
          required
        />

        <button type="submit" disabled={loading || !name.trim()}>
          {loading ? "Checking..." : "Check"}
        </button>

        {available && (
          <button type="button" onClick={handleRegister} disabled={loading}>
            Register
          </button>
        )}
      </form>

      <div className="message">{msg}</div>
    </div>
  );
}