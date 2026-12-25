import React, { useState } from "react";
import { upgradeWorldWithLore } from "../data/worldLore";
import { DEFAULT_MODEL } from "../engine/openRouter";

export default function WorldModals({
  world,
  setWorld,
  settings,
  setSettings,
  showWorldEditor,
  setShowWorldEditor,
  showSettings,
  setShowSettings,
  storageWorldKey
}) {
  const [hazardRegion, setHazardRegion] = useState("Station Zero (Dead-Center Crossing)");
  const [customHazardName, setCustomHazardName] = useState("");
  const [customHazardEffect, setCustomHazardEffect] = useState("");

  function spawnPresetHazard(preset) {
    const entry = {
      id: `hz-${Date.now()}`,
      name: preset.name,
      type: preset.type,
      region: hazardRegion,
      effect: preset.effect
    };
    setWorld((w) => ({
      ...w,
      activeHazards: [entry, ...(w.activeHazards || [])],
      chronicle: [
        ...(w.chronicle || []),
        `Day ${w.day}: [World Editor] ${preset.name} triggered in ${hazardRegion}.`
      ]
    }));
  }

  function spawnCustomHazard() {
    if (!customHazardName.trim()) return;
    spawnPresetHazard({
      name: customHazardName.trim(),
      type: "Custom",
      effect: customHazardEffect.trim() || "Sudden anomalous event."
    });
    setCustomHazardName("");
    setCustomHazardEffect("");
  }

  return (
    <>
      {showWorldEditor && (
        <div className="modal-backdrop" onClick={() => setShowWorldEditor(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="card-head">
              <strong>World Editor</strong>
              <button className="mini-btn" onClick={() => setShowWorldEditor(false)}>
                Close
              </button>
            </div>
            <h4>World Clock</h4>
            <div className="row-gap">
              <label className="small-label">Day:</label>
              <input
                type="number"
                className="num-input"
                value={world.day}
                onChange={(e) =>
                  setWorld((w) => ({ ...w, day: Math.max(1, Number(e.target.value)) }))
                }
              />
              <label className="small-label">Hour:</label>
              <input
                type="number"
                className="num-input"
                min={0}
                max={23}
                value={world.hour}
                onChange={(e) =>
                  setWorld((w) => ({
                    ...w,
                    hour: Math.min(23, Math.max(0, Number(e.target.value)))
                  }))
                }
              />
            </div>

            <h4>Spawn Disaster / Storm / Event</h4>
            <select
              className="select-input"
              value={hazardRegion}
              onChange={(e) => setHazardRegion(e.target.value)}
            >
              <option value="Global">Global</option>
              {world.regions.map((r) => (
                <option key={r.id} value={r.name}>
                  {r.name}
                </option>
              ))}
            </select>
            <div className="preset-grid">
              {world.disasterPresets.map((p) => (
                <button key={p.id} className="mini-btn" onClick={() => spawnPresetHazard(p)}>
                  + {p.name}
                </button>
              ))}
            </div>
            <div className="edit-box" style={{ marginTop: 8 }}>
              <input
                placeholder="Custom hazard / beast / event name..."
                value={customHazardName}
                onChange={(e) => setCustomHazardName(e.target.value)}
              />
              <input
                placeholder="Effect on the region..."
                value={customHazardEffect}
                onChange={(e) => setCustomHazardEffect(e.target.value)}
              />
              <button className="primary-btn" onClick={spawnCustomHazard}>
                Spawn Custom Event
              </button>
            </div>

            {(world.activeHazards || []).length > 0 && (
              <>
                <h4>Active Hazards</h4>
                {world.activeHazards.map((h) => (
                  <div key={h.id} className="row-gap space-between" style={{ marginBottom: 6 }}>
                    <span className="tiny-muted">
                      <strong>{h.name}</strong> ({h.region})
                    </span>
                    <button
                      className="mini-btn"
                      onClick={() =>
                        setWorld((w) => ({
                          ...w,
                          activeHazards: w.activeHazards.filter((x) => x.id !== h.id)
                        }))
                      }
                    >
                      Clear
                    </button>
                  </div>
                ))}
              </>
            )}
          </div>
        </div>
      )}

      {showSettings && (
        <div className="modal-backdrop" onClick={() => setShowSettings(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="card-head">
              <strong>Settings</strong>
              <button className="mini-btn" onClick={() => setShowSettings(false)}>
                Close
              </button>
            </div>
            <label className="small-label">OpenRouter API Key</label>
            <input
              type="password"
              className="full-input"
              value={settings.apiKey}
              onChange={(e) => setSettings((s) => ({ ...s, apiKey: e.target.value }))}
              placeholder="sk-or-v1-..."
            />
            <div className="row-gap space-between">
              <label className="small-label">Model</label>
              <button
                className="mini-btn"
                onClick={() => setSettings((s) => ({ ...s, model: DEFAULT_MODEL }))}
              >
                Reset to Default
              </button>
            </div>
            <input
              className="full-input"
              value={settings.model}
              onChange={(e) => setSettings((s) => ({ ...s, model: e.target.value }))}
            />
            <div className="row-gap" style={{ marginTop: 12 }}>
              <button
                className="danger-btn"
                onClick={() => {
                  if (window.confirm("Reset world data to fresh defaults?")) {
                    localStorage.removeItem(storageWorldKey);
                    setWorld(upgradeWorldWithLore({}));
                    setShowSettings(false);
                  }
                }}
              >
                Reset World
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
