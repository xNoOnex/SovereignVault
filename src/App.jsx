import React, { useEffect, useState, useRef } from 'react';
import { RACES, CLASSES, generateRandomSurvivor } from './data/lorePools.js';
import { loadWorld, saveWorld, deleteWorld } from './db/worldDb.js';
import {
  DEFAULT_MODELS,
  testOpenRouterKey,
  runChannelTurn,
  catchUpCharacter
} from './engine/openRouter.js';

export default function App() {
  const [world, setWorld] = useState(null);
  const [tab, setTab] = useState('channel');
  const [showSettings, setShowSettings] = useState(false);
  const [showSpawn, setShowSpawn] = useState(false);

  const [apiKey, setApiKey] = useState(() => localStorage.getItem('sv_api_key') || '');
  const [model, setModel] = useState(() => localStorage.getItem('sv_model') || DEFAULT_MODELS[0].id);
  const [customModel, setCustomModel] = useState('');
  const [conn, setConn] = useState({ ok: false, status: 'Not Checked' });

  const [intervention, setIntervention] = useState('');
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Draft / Spawn state
  const [draftPool, setDraftPool] = useState([]);
  const [newName, setNewName] = useState('');
  const [newRace, setNewRace] = useState(RACES[0].name);
  const [newClass, setNewClass] = useState(CLASSES[0].name);
  const [newBg, setNewBg] = useState('');

  // Vault manual edit inputs
  const [manualItem, setManualItem] = useState('');
  const [manualSpell, setManualSpell] = useState('');
  const [manualInjury, setManualInjury] = useState('');
  const [manualEvent, setManualEvent] = useState('');

  const feedEndRef = useRef(null);

  useEffect(() => {
    loadWorld('primary').then((saved) => {
      if (saved) {
        setWorld(saved);
      } else {
        setDraftPool([
          generateRandomSurvivor([]),
          generateRandomSurvivor([]),
          generateRandomSurvivor([])
        ]);
      }
    });
  }, []);

  useEffect(() => {
    if (apiKey) {
      testOpenRouterKey(apiKey).then(setConn);
    } else {
      setConn({ ok: false, status: 'No API Key' });
    }
  }, [apiKey]);

  useEffect(() => {
    feedEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [world?.activeCharId, world?.characters]);

  const activeChar = world?.characters.find((c) => c.id === world.activeCharId) || null;

  async function persistWorld(nextWorld) {
    setWorld(nextWorld);
    await saveWorld(nextWorld);
  }

  function applyStateUpdates(currentWorld, charId, updates, extraLogs = []) {
    const nextClock = currentWorld.clock + (updates?.hoursElapsed || 0);
    const nextEvents = [...currentWorld.globalEvents];
    if (updates?.newGlobalEvent) {
      nextEvents.push(`Day ${Math.floor(nextClock / 24) + 1}: ${updates.newGlobalEvent}`);
    }

    let nextChars = currentWorld.characters.map((c) => {
      if (c.id !== charId) return c;
      const inv = [...c.inventory];
      (updates?.addItems || []).forEach((item) => {
        if (item && !inv.includes(item)) inv.push(item);
      });
      const filteredInv = inv.filter((item) => !(updates?.removeItems || []).includes(item));

      const spells = [...c.spells];
      (updates?.addSpells || []).forEach((s) => {
        if (s && !spells.includes(s)) spells.push(s);
      });

      const injuries = [...c.injuries];
      (updates?.addInjuries || []).forEach((inj) => {
        if (inj && !injuries.includes(inj)) injuries.push(inj);
      });
      const filteredInjuries = injuries.filter((inj) => !(updates?.removeInjuries || []).includes(inj));

      const rels = [...c.relationships];
      (updates?.addRelationships || []).forEach((r) => {
        if (r && !rels.includes(r)) rels.push(r);
      });

      return {
        ...c,
        location: updates?.location || c.location,
        inventory: filteredInv,
        spells,
        injuries: filteredInjuries,
        relationships: rels,
        lastActiveClock: nextClock,
        logs: [...c.logs, ...extraLogs]
      };
    });

    if (updates?.discoveredNpc?.name) {
      const exists = nextChars.some(
        (c) => c.name.toLowerCase() === updates.discoveredNpc.name.toLowerCase()
      );
      if (!exists) {
        const npc = updates.discoveredNpc;
        const raceObj = RACES.find((r) => r.name.toLowerCase() === (npc.race || '').toLowerCase());
        const classObj = CLASSES.find((cl) => cl.name.toLowerCase() === (npc.className || '').toLowerCase());
        nextChars.push({
          id: crypto.randomUUID(),
          name: npc.name,
          race: npc.race || 'Human',
          raceRule: raceObj?.rule || 'Survivor of the Great Crack.',
          className: npc.className || 'Wanderer',
          classDesc: classObj?.desc || 'Resourceful survivor.',
          background: npc.background || 'Encountered in ruined New York.',
          traits: [],
          location: npc.location || activeChar?.location || 'Ruined NYC',
          inventory: [],
          spells: [],
          injuries: [],
          relationships: [`Met ${activeChar?.name || 'another survivor'}`],
          status: 'Alive',
          lastActiveClock: nextClock,
          logs: [{ role: 'system', text: `Channel unlocked after crossing paths with ${activeChar?.name}.` }]
        });
      }
    }

    return {
      ...currentWorld,
      clock: nextClock,
      globalEvents: nextEvents,
      characters: nextChars
    };
  }

  async function startWorldWithFirstChannel(chosenId) {
    const initialized = draftPool.map((c) => ({
      ...c,
      logs: [{ role: 'system', text: `Channel locked onto ${c.name} (${c.race} ${c.className}) at ${c.location}.` }]
    }));
    const newWorld = {
      id: 'primary',
      clock: 8,
      globalEvents: ['Ten days after the Great Crack. 800,000 remain in ruined NYC.'],
      activeCharId: chosenId,
      characters: initialized
    };
    await persistWorld(newWorld);
  }

  async function handleTurn(isIntervene) {
    if (!conn.ok) {
      setShowSettings(true);
      return;
    }
    if (!activeChar || busy) return;
    if (isIntervene && !intervention.trim()) return;

    setBusy(true);
    setErrorMsg('');
    const textToSend = isIntervene ? intervention.trim() : null;
    if (isIntervene) setIntervention('');

    try {
      const { narrative, updates } = await runChannelTurn({
        apiKey,
        model: customModel.trim() || model,
        world,
        character: activeChar,
        intervention: textToSend
      });

      const newLogs = [];
      if (textToSend) {
        newLogs.push({ role: 'constellation', text: `[Constellation]: ${textToSend}` });
      }
      newLogs.push({ role: 'story', text: narrative });

      const nextWorld = applyStateUpdates(world, activeChar.id, updates, newLogs);
      await persistWorld(nextWorld);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleSwitchChannel(targetChar) {
    if (!world || busy) return;
    const switched = { ...world, activeCharId: targetChar.id };
    await persistWorld(switched);
    setTab('channel');

    if (conn.ok && world.clock > (targetChar.lastActiveClock || 0)) {
      setBusy(true);
      setErrorMsg('');
      try {
        const { narrative, updates } = await catchUpCharacter({
          apiKey,
          model: customModel.trim() || model,
          world: switched,
          character: targetChar
        });
        const caughtUp = applyStateUpdates(switched, targetChar.id, updates, [
          { role: 'system', text: `[Off-Screen Catch-Up]\n${narrative}` }
        ]);
        await persistWorld(caughtUp);
      } catch (err) {
        setErrorMsg(err.message);
      } finally {
        setBusy(false);
      }
    }
  }

  async function handleSpawnCustom() {
    const raceObj = RACES.find((r) => r.name === newRace) || RACES[0];
    const classObj = CLASSES.find((c) => c.name === newClass) || CLASSES[0];
    const char = {
      id: crypto.randomUUID(),
      name: newName.trim() || `Survivor-${Math.floor(100 + Math.random() * 900)}`,
      race: raceObj.name,
      raceRule: raceObj.rule,
      className: classObj.name,
      classDesc: classObj.desc,
      background: newBg.trim() || 'Dropped into ruined NYC.',
      traits: [],
      location: 'Midtown Ruins',
      inventory: ['Scavenged Pack'],
      spells: [`Basic ${classObj.name} Technique`],
      injuries: [],
      relationships: [],
      status: 'Alive',
      lastActiveClock: world ? world.clock : 8,
      logs: [{ role: 'system', text: 'Channel opened by Constellation.' }]
    };

    if (world) {
      await persistWorld({ ...world, characters: [...world.characters, char] });
    } else {
      setDraftPool([...draftPool, char]);
    }
    setNewName('');
    setNewBg('');
    setShowSpawn(false);
  }

  async function saveApiSettings() {
    localStorage.setItem('sv_api_key', apiKey.trim());
    localStorage.setItem('sv_model', customModel.trim() || model);
    const result = await testOpenRouterKey(apiKey);
    setConn(result);
    if (result.ok) setShowSettings(false);
  }

  async function updateActiveCharField(field, updater) {
    if (!world || !activeChar) return;
    const nextChars = world.characters.map((c) =>
      c.id === activeChar.id ? { ...c, [field]: updater(c[field]) } : c
    );
    await persistWorld({ ...world, characters: nextChars });
  }

  async function handleResetWorld() {
    await deleteWorld('primary');
    setWorld(null);
    setDraftPool([
      generateRandomSurvivor([]),
      generateRandomSurvivor([]),
      generateRandomSurvivor([])
    ]);
    setShowSettings(false);
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <div className="brand">SovereignVault</div>
          <div className="clock-pill">
            {world ? `Day ${Math.floor(world.clock / 24) + 1} · ${String(world.clock % 24).padStart(2, '0')}:00` : 'World Draft'}
          </div>
        </div>
        <button className="status-btn" onClick={() => setShowSettings(true)}>
          <span className={`dot ${conn.ok ? 'ok' : ''}`} />
          <span>{conn.ok ? 'API Connected' : 'API Disconnected'}</span>
        </button>
      </header>

      {!world ? (
        <main className="main-area">
          <div className="card">
            <h3>Choose Your First Constellation Channel</h3>
            <p className="muted">
              Pick which survivor to tune into first. The others stay in your World Roster so you can switch channels anytime.
            </p>
            <div className="row" style={{ marginTop: 10 }}>
              <button
                className="secondary"
                onClick={() =>
                  setDraftPool([
                    generateRandomSurvivor([]),
                    generateRandomSurvivor([]),
                    generateRandomSurvivor([])
                  ])
                }
              >
                Reroll Batch
              </button>
              <button className="secondary" onClick={() => setShowSpawn(true)}>
                + Custom Survivor
              </button>
            </div>
          </div>

          {draftPool.map((c) => (
            <div className="card" key={c.id}>
              <h3>{c.name}</h3>
              <div>
                <span className="tag">{c.race}</span>
                <span className="tag">{c.className}</span>
              </div>
              <p className="muted">{c.raceRule}</p>
              <p className="muted">{c.classDesc}</p>
              <button onClick={() => startWorldWithFirstChannel(c.id)}>
                Tune Into Channel
              </button>
            </div>
          ))}
        </main>
      ) : (
        <>
          <main className="main-area">
            {errorMsg && (
              <div className="card" style={{ borderColor: 'var(--danger)' }}>
                <strong>Error:</strong> {errorMsg}
              </div>
            )}

            {tab === 'channel' && activeChar && (
              <>
                <div className="card">
                  <h3>{activeChar.name}</h3>
                  <div className="muted">
                    {activeChar.race} · {activeChar.className} · {activeChar.location}
                  </div>
                </div>

                {activeChar.logs.map((entry, idx) => (
                  <div key={idx} className={`feed-entry ${entry.role}`}>
                    {entry.text}
                  </div>
                ))}
                <div ref={feedEndRef} />
              </>
            )}

            {tab === 'roster' && (
              <>
                <div className="row" style={{ marginBottom: 12 }}>
                  <button onClick={() => setShowSpawn(true)}>+ Spawn Survivor</button>
                  <button
                    className="secondary"
                    onClick={async () => {
                      const rnd = generateRandomSurvivor(world.characters.map((c) => c.name));
                      rnd.lastActiveClock = world.clock;
                      rnd.logs = [{ role: 'system', text: 'Random survivor detected in the ruins.' }];
                      await persistWorld({ ...world, characters: [...world.characters, rnd] });
                    }}
                  >
                    + Random Drop
                  </button>
                </div>

                {world.characters.map((c) => (
                  <div
                    className="card"
                    key={c.id}
                    style={{
                      borderColor: c.id === world.activeCharId ? 'var(--accent)' : 'var(--border)'
                    }}
                  >
                    <h3>
                      {c.name} {c.id === world.activeCharId ? '(Watching)' : ''}
                    </h3>
                    <div>
                      <span className="tag">{c.race}</span>
                      <span className="tag">{c.className}</span>
                      <span className="tag">{c.location}</span>
                    </div>
                    <p className="muted">{c.raceRule}</p>
                    <button onClick={() => handleSwitchChannel(c)} disabled={busy}>
                      {c.id === world.activeCharId ? 'Open Feed' : 'Switch Channel'}
                    </button>
                  </div>
                ))}
              </>
            )}

            {tab === 'vault' && activeChar && (
              <>
                <div className="card">
                  <h3>Inventory ({activeChar.name})</h3>
                  <div>
                    {activeChar.inventory.map((item) => (
                      <span
                        className="tag"
                        key={item}
                        onClick={() =>
                          updateActiveCharField('inventory', (arr) => arr.filter((x) => x !== item))
                        }
                      >
                        {item} ✕
                      </span>
                    ))}
                  </div>
                  <div className="row" style={{ marginTop: 8 }}>
                    <input
                      placeholder="Add item..."
                      value={manualItem}
                      onChange={(e) => setManualItem(e.target.value)}
                    />
                    <button
                      onClick={() => {
                        if (!manualItem.trim()) return;
                        updateActiveCharField('inventory', (arr) => [...arr, manualItem.trim()]);
                        setManualItem('');
                      }}
                    >
                      Add
                    </button>
                  </div>
                </div>

                <div className="card">
                  <h3>Spells & Skills</h3>
                  <div>
                    {activeChar.spells.map((s) => (
                      <span
                        className="tag"
                        key={s}
                        onClick={() =>
                          updateActiveCharField('spells', (arr) => arr.filter((x) => x !== s))
                        }
                      >
                        {s} ✕
                      </span>
                    ))}
                  </div>
                  <div className="row" style={{ marginTop: 8 }}>
                    <input
                      placeholder="Add spell/skill..."
                      value={manualSpell}
                      onChange={(e) => setManualSpell(e.target.value)}
                    />
                    <button
                      onClick={() => {
                        if (!manualSpell.trim()) return;
                        updateActiveCharField('spells', (arr) => [...arr, manualSpell.trim()]);
                        setManualSpell('');
                      }}
                    >
                      Add
                    </button>
                  </div>
                </div>

                <div className="card">
                  <h3>Injuries</h3>
                  <div>
                    {activeChar.injuries.map((inj) => (
                      <span
                        className="tag"
                        key={inj}
                        onClick={() =>
                          updateActiveCharField('injuries', (arr) => arr.filter((x) => x !== inj))
                        }
                      >
                        {inj} ✕
                      </span>
                    ))}
                  </div>
                  <div className="row" style={{ marginTop: 8 }}>
                    <input
                      placeholder="Add injury..."
                      value={manualInjury}
                      onChange={(e) => setManualInjury(e.target.value)}
                    />
                    <button
                      onClick={() => {
                        if (!manualInjury.trim()) return;
                        updateActiveCharField('injuries', (arr) => [...arr, manualInjury.trim()]);
                        setManualInjury('');
                      }}
                    >
                      Add
                    </button>
                  </div>
                </div>

                <div className="card">
                  <h3>Global World Events</h3>
                  {world.globalEvents.map((ev, i) => (
                    <p className="muted" key={i}>• {ev}</p>
                  ))}
                  <div className="row" style={{ marginTop: 8 }}>
                    <input
                      placeholder="Trigger global world change..."
                      value={manualEvent}
                      onChange={(e) => setManualEvent(e.target.value)}
                    />
                    <button
                      onClick={async () => {
                        if (!manualEvent.trim()) return;
                        await persistWorld({
                          ...world,
                          globalEvents: [...world.globalEvents, manualEvent.trim()]
                        });
                        setManualEvent('');
                      }}
                    >
                      Pin
                    </button>
                  </div>
                </div>
              </>
            )}
          </main>

          {tab === 'channel' && (
            <div className="control-bar">
              <div className="row">
                <input
                  placeholder="Intervene as a Constellation (whisper, gift, disaster)..."
                  value={intervention}
                  onChange={(e) => setIntervention(e.target.value)}
                  disabled={busy}
                />
                <button onClick={() => handleTurn(true)} disabled={busy || !intervention.trim()}>
                  Intervene
                </button>
              </div>
              <button className="secondary" onClick={() => handleTurn(false)} disabled={busy}>
                {busy ? 'Simulating...' : 'Watch Silently (Next Turn)'}
              </button>
            </div>
          )}

          <nav className="bottom-nav">
            <button
              className={`nav-btn ${tab === 'channel' ? 'active' : ''}`}
              onClick={() => setTab('channel')}
            >
              Channel
            </button>
            <button
              className={`nav-btn ${tab === 'roster' ? 'active' : ''}`}
              onClick={() => setTab('roster')}
            >
              Roster ({world.characters.length})
            </button>
            <button
              className={`nav-btn ${tab === 'vault' ? 'active' : ''}`}
              onClick={() => setTab('vault')}
            >
              Vault
            </button>
          </nav>
        </>
      )}

      {showSettings && (
        <div className="modal-backdrop" onClick={() => setShowSettings(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>OpenRouter Settings</h3>
            <p className="muted">Status: {conn.status}</p>
            <label className="muted">API Key (Stored locally on device only)</label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="sk-or-v1-..."
              style={{ marginBottom: 10 }}
            />
            <label className="muted">Model</label>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              style={{ marginBottom: 10 }}
            >
              {DEFAULT_MODELS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
            <label className="muted">Custom Model ID (optional override)</label>
            <input
              value={customModel}
              onChange={(e) => setCustomModel(e.target.value)}
              placeholder="e.g. deepseek/deepseek-v4.1-flash-1214"
              style={{ marginBottom: 12 }}
            />
            <div className="row">
              <button onClick={saveApiSettings}>Save & Test</button>
              <button className="secondary" onClick={() => setShowSettings(false)}>
                Close
              </button>
            </div>
            {world && (
              <div style={{ marginTop: 16 }}>
                <button className="danger" onClick={handleResetWorld}>
                  Wipe & Start New World
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {showSpawn && (
        <div className="modal-backdrop" onClick={() => setShowSpawn(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Create Survivor</h3>
            <input
              placeholder="Name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              style={{ marginBottom: 8 }}
            />
            <select
              value={newRace}
              onChange={(e) => setNewRace(e.target.value)}
              style={{ marginBottom: 8 }}
            >
              {RACES.map((r) => (
                <option key={r.name} value={r.name}>
                  {r.name} ({r.group})
                </option>
              ))}
            </select>
            <select
              value={newClass}
              onChange={(e) => setNewClass(e.target.value)}
              style={{ marginBottom: 8 }}
            >
              {CLASSES.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name} ({c.group})
                </option>
              ))}
            </select>
            <textarea
              rows={3}
              placeholder="Personality & background..."
              value={newBg}
              onChange={(e) => setNewBg(e.target.value)}
              style={{ marginBottom: 10 }}
            />
            <div className="row">
              <button onClick={handleSpawnCustom}>Add to World</button>
              <button className="secondary" onClick={() => setShowSpawn(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
