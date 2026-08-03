"use client";

import { useState } from "react";

export default function Home() {
  const [name, setName] = useState("");
  const [revealed, setRevealed] = useState(false);

  const cleanName = name.trim();

  function handleSubmit(e) {
    e.preventDefault();
    if (!cleanName) return;
    setRevealed(true);
  }

  function reset() {
    setRevealed(false);
    setName("");
  }

  return (
    <main className="page">
      <div className="flowers" aria-hidden="true" />

      <div className="content">
        {!revealed ? (
          <>
            <h1 className="prompt fadeUp">A secret gift 🎁</h1>
            <p className="sub fadeUp delay1">
              Tell me your name to open your message
            </p>

            <form className="form fadeUp delay2" onSubmit={handleSubmit}>
              <input
                className="input"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Type your name here"
                aria-label="Your name"
                maxLength={30}
                autoFocus
              />
              <button className="button" type="submit" disabled={!cleanName}>
                Reveal
              </button>
            </form>
          </>
        ) : (
          <>
            <h1 className="greeting fadeUp">Hi {cleanName},</h1>

            <div className="messageBox fadeUp delay1">
              <p>
                Welcome to the ICT Class.
                <br />
                Let&rsquo;s do something different!
              </p>
            </div>

            <button className="again fadeUp delay2" onClick={reset}>
              Try another name
            </button>
          </>
        )}
      </div>

      <div className="credit">Created by, Chathuni Sihara</div>
    </main>
  );
}