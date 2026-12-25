import React, { useState } from "react";
import { peekGodThoughts } from "../engine/openRouter";

export default function CodexTab({
  world,
  setWorld,
  settings,
  busy,
  setBusy,
  setErrorMsg,
  onOpenGodDm
}) {
  const [codexSubTab, setCodexSubTab] = useState("pantheon");
  const [selectedGodId, setSelectedGodId] = useState(null);
  const [godThoughts, setGodThoughts] = useState({});

  const selectedGod = world.gods.find((g) => g.id === selectedGodId) || null;

  function updateGodDescent(godId, value) {
    setWorld((w) => ({
      ...w,
      gods: w.gods.map((g) =>
        g.id === godId ? { ...g, descentProgress: Number(value) } : g
      )
    }));
  }

  async function handlePeekThoughts(god) {
    if (!god || busy) return;
    setBusy(true);
    setErrorMsg("");
    try {
      const thought = await peekGodThoughts({
        apiKey: settings.apiKey,
        model: settings.model,
        world,
        god
      });
      setGodThoughts((prev) => ({ ...prev, [god.id]: thought }));
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="pane">
      <div className="subtabs">
        {[
          ["pantheon", "Pantheon"],
          ["realms", "Realms"],
          ["regions", "Regions"],
          ["laws", "Laws & Magic"],
          ["calendar", "Calendar"]
        ].map(([key, label]) => (
          <button
            key={key}
            className={codexSubTab === key ? "active" : ""}
            onClick={() => setCodexSubTab(key)}
          >
            {label}
          </button>
        ))}
      </div>

      {codexSubTab === "pantheon" && !selectedGod && (
        <div className="feed">
          {world.gods.map((g) => (
            <div
              key={g.id}
              className={`card clickable ${g.deceased ? "deceased-card" : ""}`}
              onClick={() => setSelectedGodId(g.id)}
            >
              <div className="card-head">
                <strong>{g.name}</strong>
                <span className={`badge ${g.deceased ? "deceased-badge" : ""}`}>
                  {g.deceased ? "Deceased" : g.tier}
                </span>
              </div>
              <div className="tiny-muted">
                {g.domain} · {g.realm}
                {g.deceased
                  ? ` · Fallen${g.causeOfDeath ? ` (${g.causeOfDeath})` : ""}`
                  : ` · Descent: ${g.descentProgress}% (${g.descentStance})`}
              </div>
            </div>
          ))}
        </div>
      )}

      {codexSubTab === "pantheon" && selectedGod && (
        <div className="card">
          <button className="mini-btn" onClick={() => setSelectedGodId(null)}>
            ← Back to Pantheon
          </button>
          <div className="card-head" style={{ marginTop: 10 }}>
            <strong>{selectedGod.name}</strong>
            <span className={`badge ${selectedGod.deceased ? "deceased-badge" : ""}`}>
              {selectedGod.deceased ? "Deceased" : selectedGod.tier}
            </span>
          </div>
          <div className="tiny-muted">
            Domain: {selectedGod.domain} · Realm: {selectedGod.realm}
          </div>

          {selectedGod.deceased ? (
            <div className="thought-box" style={{ borderLeftColor: "var(--danger)" }}>
              <strong>Status: Deceased</strong>
              <p>{selectedGod.causeOfDeath || "Slain or dissolved in a cosmic shift."}</p>
            </div>
          ) : (
            <>
              <div style={{ marginTop: 10 }}>
                <label className="small-label">
                  Descent Progress: {selectedGod.descentProgress}% ({selectedGod.descentStance})
                </label>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={selectedGod.descentProgress}
                  onChange={(e) => updateGodDescent(selectedGod.id, e.target.value)}
                  style={{ width: "100%" }}
                />
              </div>
              {!selectedGod.isPlayer && (
                <div className="row-gap" style={{ marginTop: 8 }}>
                  <button
                    className="primary-btn"
                    onClick={() => onOpenGodDm(selectedGod.id)}
                  >
                    Send Private DM
                  </button>
                  <button
                    className="mini-btn"
                    disabled={busy}
                    onClick={() => handlePeekThoughts(selectedGod)}
                  >
                    {busy ? "..." : "Read God's Thoughts"}
                  </button>
                </div>
              )}
              {godThoughts[selectedGod.id] && (
                <div className="thought-box">
                  <strong>Unfiltered Inner Thoughts:</strong>
                  <p>{godThoughts[selectedGod.id]}</p>
                </div>
              )}
            </>
          )}

          <h4>Sanctuary: {selectedGod.sanctuary?.name || "None"}</h4>
          <p className="msg-text">{selectedGod.sanctuary?.description || "Dissolved."}</p>
          <h4>Backstory</h4>
          <p className="msg-text">{selectedGod.backstory}</p>
          <h4>Skills</h4>
          <ul className="bullet-list">
            {(selectedGod.skills || []).map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
          <h4>Living History</h4>
          <ul className="bullet-list">
            {(selectedGod.history || []).map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>
          <h4>Opinions</h4>
          <ul className="bullet-list">
            {Object.entries(selectedGod.opinions || {}).map(([k, v]) => (
              <li key={k}>
                <strong>{k}:</strong> {v}
              </li>
            ))}
          </ul>
        </div>
      )}

      {codexSubTab === "realms" && (
        <div className="feed">
          <div className="card">
            <div className="section-title">Origin Myth</div>
            <p className="msg-text">{world.originMyth}</p>
          </div>
          {world.realms.map((r) => (
            <div key={r.id} className="card">
              <div className="card-head">
                <strong>{r.name}</strong>
                <span className="badge">{r.rulers}</span>
              </div>
              <p className="msg-text">{r.description}</p>
            </div>
          ))}
        </div>
      )}

      {codexSubTab === "regions" && (
        <div className="feed">
          {world.regions.map((r) => (
            <div key={r.id} className="card">
              <strong>{r.name}</strong>
              <div className="tiny-muted">
                Capital: {r.capital} · Academy: {r.academy}
              </div>
              <p className="msg-text">{r.summary}</p>
            </div>
          ))}
          <div className="section-title">Factions</div>
          {world.factions.map((f) => (
            <div key={f.id} className="card">
              <strong>{f.name}</strong>
              <div className="tiny-muted">
                Leader: {f.leader} · Patron: {f.patron}
              </div>
              <ul className="bullet-list">
                {(f.history || []).map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {codexSubTab === "laws" && (
        <div className="feed">
          <div className="section-title">Cosmic Laws</div>
          {world.cosmicLaws.map((l) => (
            <div key={l.id} className="card">
              <strong>{l.name}</strong>
              <p className="msg-text">{l.description}</p>
            </div>
          ))}
          <div className="section-title">Kingdom & Faction Laws</div>
          {world.kingdomLaws.map((l) => (
            <div key={l.id} className="card">
              <strong>{l.faction}</strong>{" "}
              <span className="tiny-muted">({l.region})</span>
              <p className="msg-text">{l.rule}</p>
            </div>
          ))}
          <div className="section-title">Spell Grimoire</div>
          {world.magicSchools.map((s) => (
            <div key={s.id} className="card">
              <strong>{s.name}</strong>
              <div className="tiny-muted">Cost: {s.cost}</div>
              <ul className="bullet-list">
                {s.spells.map((sp) => (
                  <li key={sp.name}>
                    <strong>{sp.name}</strong> ({sp.tier}): {sp.effect}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {codexSubTab === "calendar" && (
        <div className="feed">
          <div className="section-title">Continental Calendar</div>
          {world.calendar.map((c) => (
            <div key={c.id} className="card">
              <strong>{c.name}</strong>
              <div className="tiny-muted">
                {c.location} · Starts Day {c.startDay} (Every {c.intervalDays} days)
              </div>
              <p className="msg-text">{c.description}</p>
            </div>
          ))}
          <div className="section-title">Active Bounties</div>
          {world.bounties.map((b) => (
            <div key={b.id} className="card">
              <strong>{b.target}</strong>
              <div className="tiny-muted">Issuer: {b.issuer}</div>
              <p className="msg-text">Reward: {b.reward}</p>
            </div>
          ))}
          <div className="section-title">World Chronicle</div>
          <div className="card">
            <ul className="bullet-list">
              {(world.chronicle || []).map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
