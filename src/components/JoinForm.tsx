"use client";

import { FormEvent, useState } from "react";

const MAIL = "hello@padelleaders.com";

export function JoinForm() {
  const [status, setStatus] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const role = String(data.get("role") ?? "").trim();
    const city = String(data.get("city") ?? "").trim();
    const note = String(data.get("note") ?? "").trim();

    const body = [
      name && `Name: ${name}`,
      role && `What I run: ${role}`,
      city && `City: ${city}`,
      note && `Note: ${note}`,
    ]
      .filter(Boolean)
      .join("\n");

    const href = `mailto:${MAIL}?subject=${encodeURIComponent(
      "Padel Leaders / join",
    )}&body=${encodeURIComponent(body)}`;

    setStatus(
      "This opens a mail draft. Nothing is stored on this site.",
    );
    window.location.href = href;
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" type="text" autoComplete="name" />
      </div>
      <div className="field">
        <label htmlFor="role">What you run</label>
        <input
          id="role"
          name="role"
          type="text"
          placeholder="Club, brand, fund, product..."
        />
      </div>
      <div className="field">
        <label htmlFor="city">City</label>
        <input id="city" name="city" type="text" autoComplete="address-level2" />
      </div>
      <div className="field">
        <label htmlFor="note">Why you belong here</label>
        <textarea id="note" name="note" />
      </div>
      <button className="btn btn-ball" type="submit">
        Open a mail draft
      </button>
      <p className="join-note">
        Sends nothing to a server. Uses {MAIL} as a first-cut contact.
      </p>
      {status ? <p className="form-status">{status}</p> : null}
    </form>
  );
}
