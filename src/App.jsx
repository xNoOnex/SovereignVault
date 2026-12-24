import React, { useEffect, useState, useRef } from 'react';
import { RACES, CLASSES, generateRandomSurvivor } from './data/lorePools.js';
import {
  PLAYER_IDENTITY,
  DIVINE_TIERS,
  DIVINE_FACTIONS,
  BESTIARY,
  WORLD_HISTORY,
  REGIONS,
  FACTIONS,
  INITIAL_LOCATIONS,
  NOTABLE_NPCS,
  upgradeWorldWithLore
} from './data/worldLore.js';
import { loadWorld, saveWorld, deleteWorld } from './db/worldDb.js';
import {
  DEFAULT_MODELS,
  testOpenRouterKey,
  runChannelTurn,
  continueChannelTurn,
  peekInnerThoughts,
  catchUpCharacter,
  runSanctuaryChat,
  runConstellationBoard,
  runGlobalNewsPulse,
  generateBountyContract
} from './engine/openRouter.js';

const SYMBOLS = [
  { label: '**', open: '*', close: '*' },
  { label: '()', open: '(', close: ')' },
  { label: '[]', open: '[', close: ']' },
  { label: ':', open: ': ', close: '' },
  { label: '""', open: '"', close: '"' },
  { label: "''", open: "'", close: "'" }
];

export default function App() {
  const [world, setWorld] = useState(null);
  const [tab, setTab] = useState('channel');
  const [boardSub, setBoardSub] = useState('constellation');
  const [codexSub, setCodexSub] = useState('sheet');
  const [showSettings, setShowSettings] = useState(false);
  const [showSpawn, setShowSpawn] = useState(false);
  const [showThoughts, setShowThoughts] = useState(false);
  const [thoughtTarget, setThoughtTarget] = useState('');

  const [apiKey, setApiKey] = useState(() => localStorage.getItem('sv_api_key') || '');
  const [model, setModel] = useState(() => localStorage.getItem('sv_model') || DEFAULT_MODELS[0].id);
  const [customModel, setCustomModel] = useState('');
  const [strictLock, setStrictLock] = useState(() => localStorage.getItem('sv_strict') === 'true');
  const [zdr, setZdr] = useState(() => localStorage.getItem('sv_zdr') === 'true');
  const [conn, setConn] = useState({ ok: false, status: 'Not Checked' });

  const [intervention, setIntervention] = useState('');
  const [sanctuaryInput, setSanctuaryInput] = useState('');
  const [boardInput, setBoardInput] = useState('');
  const [isAnonPost, setIsAnonPost] = useState(false);

  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [editingIdx, setEditingIdx] = useState(null);
  const [editingText, setEditingText] = useState('');

  const [draftPool, setDraftPool] = useState([]);
  const [newName, setNewName] = useState('');
  const [newRace, setNewRace] = useState(RACES[0].name);
  const [newClass, setNewClass] = useState(CLASSES[0].name);
  const [newRegion, setNewRegion] = useState(REGIONS[0].name);
  const [newBg, setNewBg] = useState('');

  const [manualItem, setManualItem] = useState('');
  const [manualSpell, setManualSpell] = useState('');
  const [manualInjury, setManualInjury] = useState('');
  const [manualLang, setManualLang] = useState('');
  const [manualEvent, setManualEvent] = useState('');

  const feedEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    loadWorld('primary').then(async (saved) => {
      if (saved) {
        const upgraded = upgradeWorldWithLore(saved);
        setWorld(upgraded);
        await saveWorld(upgraded);
      } else {
        setDraftPool([NOTABLE_NPCS[0], generateRandomSurvivor([]), generateRandomSurvivor([])]);
      }
    });
  }, []);

  useEffect(() => {
    if (apiKey) testOpenRouterKey(apiKey).then(setConn);
    else setConn({ ok: false, status: 'No API Key' });
  }, [apiKey]);

  useEffect(() => {
    if (tab === 'channel' || tab === 'sanctuary') {
      setTimeout(() => feedEndRef.current?.scrollIntoView({ behavior: 'auto' }), 40);
    }
  }, [tab, world?.activeCharId, world?.characters]);

  const activeChar = world?.characters.find((c) => c.id === world.activeCharId) || null;
  const activeModel = customModel.trim() || model;

  async function persistWorld(nextWorld) {
    setWorld(nextWorld);
    await saveWorld(nextWorld);
  }

  function insertSymbol(open, close) {
    const el = inputRef.current;
    if (!el) return setIntervention((p) => p + open + close);
    const start = el.selectionStart ?? intervention.length;
    const end = el.selectionEnd ?? intervention.length;
    const sel = intervention.slice(start, end);
    setIntervention(intervention.slice(0, start) + open + sel + close + intervention.slice(end));
    setTimeout(() => {
      el.focus();
      const pos = start + open.length + sel.length;
      el.setSelectionRange(pos, pos);
    }, 0);
  }

  function applyStateUpdates(currentWorld, charId, updates, extraLogs = [], replaceLast = false, appendLast = false) {
    const nextClock = currentWorld.clock + (updates?.hoursElapsed || 0);
    const nextChronicle = [...(currentWorld.chronicle || [])];
    const nextLocations = [...(currentWorld.locations || [])];

    if (updates?.newGlobalEvent) {
      nextChronicle.push(`Day ${Math.floor(nextClock / 24) + 1}: ${updates.newGlobalEvent}`);
    }

    const targetChar = currentWorld.characters.find((c) => c.id === charId);
    const resolvedLoc = updates?.location || targetChar?.location || 'Ruined NYC';
    const resolvedReg = updates?.region || targetChar?.region || REGIONS[0].name;

    if (updates?.locationEvent) {
      const idx = nextLocations.findIndex((l) => l.name.toLowerCase() === resolvedLoc.toLowerCase());
      if (idx >= 0) {
        nextLocations[idx] = { ...nextLocations[idx], history: [...nextLocations[idx].history, updates.locationEvent] };
      } else {
        nextLocations.push({ name: resolvedLoc, region: resolvedReg, history: [updates.locationEvent] });
      }
    }

    let nextChars = currentWorld.characters.map((c) => {
      if (c.id !== charId) return c;
      const merge = (base, add = [], rem = []) => {
        const arr = [...(base || [])];
        add.forEach((x) => { if (x && !arr.includes(x)) arr.push(x); });
        return arr.filter((x) => !rem.includes(x));
      };

      let logs = [...(c.logs || [])];
      if (appendLast && extraLogs.length) {
        for (let i = logs.length - 1; i >= 0; i--) {
          if (logs[i].role === 'story') {
            logs[i] = { ...logs[i], text: `${logs[i].text} ${extraLogs[0].text}`.trim() };
            break;
          }
        }
      } else if (replaceLast && extraLogs.length) {
        for (let i = logs.length - 1; i >= 0; i--) {
          if (logs[i].role === 'story') { logs[i] = extraLogs[0]; break; }
        }
      } else {
        logs = [...logs, ...extraLogs];
      }

      const died = Boolean(updates?.characterDied);
      if (died) nextChronicle.push(`Day ${Math.floor(nextClock / 24) + 1}: ${c.name} died. ${updates?.legacySummary || ''}`.trim());

      return {
        ...c,
        region: resolvedReg,
        location: resolvedLoc,
        inventory: merge(c.inventory, updates?.addItems, updates?.removeItems),
        spells: merge(c.spells, updates?.addSpells),
        injuries: merge(c.injuries, updates?.addInjuries, updates?.removeInjuries),
        languages: merge(c.languages, updates?.addLanguages),
        relationships: merge(c.relationships, updates?.addRelationships),
        status: died ? 'Dead' : c.status,
        legacySummary: updates?.legacySummary || c.legacySummary || '',
        lastActiveClock: nextClock,
        logs
      };
    });

    if (updates?.discoveredNpc?.name) {
      const npc = updates.discoveredNpc;
      if (!nextChars.some((c) => c.name.toLowerCase() === npc.name.toLowerCase())) {
        const newId = crypto.randomUUID();
        const isApp = updates?.apprenticeLinked?.toLowerCase() === npc.name.toLowerCase();
        nextChars.push({
          id: newId,
          name: npc.name,
          race: npc.race || 'Human',
          raceRule: RACES.find((r) => r.name.toLowerCase() === (npc.race || '').toLowerCase())?.rule || 'Survivor.',
          className: npc.className || 'Wanderer',
          classDesc: CLASSES.find((cl) => cl.name.toLowerCase() === (npc.className || '').toLowerCase())?.desc || 'Survivor.',
          faction: npc.faction || 'Independent',
          languages: npc.languages || ['English', 'Rift-Pidgin'],
          background: npc.background || 'Encountered in the expanded US.',
          traits: [],
          region: resolvedReg,
          location: npc.location || resolvedLoc,
          inventory: [],
          spells: [],
          injuries: [],
          relationships: [`Met ${targetChar?.name || 'another survivor'}`],
          mentorId: isApp ? charId : null,
          apprenticeIds: [],
          legacySummary: '',
          status: 'Alive',
          lastActiveClock: nextClock,
          sanctuaryLogs: [],
          logs: [{ role: 'system', text: `Channel unlocked after crossing paths with ${targetChar?.name}.` }]
        });
        if (isApp) {
          nextChars = nextChars.map((c) => c.id === charId ? { ...c, apprenticeIds: [...(c.apprenticeIds || []), newId] } : c);
        }
      }
    }

    return { ...currentWorld, clock: nextClock, chronicle: nextChronicle, locations: nextLocations, characters: nextChars };
  }

  async function startWorldWithFirstChannel(chosenId) {
    const initialized = draftPool.map((c) => ({
      region: c.region || REGIONS[0].name,
      languages: c.languages || ['English', 'Rift-Pidgin'],
      faction: c.faction || 'Independent',
      mentorId: null,
      apprenticeIds: [],
      legacySummary: '',
      sanctuaryLogs: [],
      ...c,
      logs: c.logs?.length ? c.logs : [{ role: 'system', text: `Channel locked onto ${c.name} at ${c.location}.` }]
    }));
    await persistWorld(upgradeWorldWithLore({
      id: 'primary',
      clock: 8,
      chronicle: [...WORLD_HISTORY],
      factions: FACTIONS,
      regions: REGIONS,
      locations: INITIAL_LOCATIONS,
      activeCharId: chosenId,
      characters: initialized
    }));
  }

  async function handleTurn(isIntervene) {
    if (!conn.ok) return setShowSettings(true);
    if (!activeChar || busy || (isIntervene && !intervention.trim())) return;
    setBusy(true); setErrorMsg('');
    const text = isIntervene ? intervention.trim() : null;
    if (isIntervene) setIntervention('');
    try {
      const { narrative, updates } = await runChannelTurn({ apiKey, model: activeModel, world, character: activeChar, intervention: text, strictLock, zdr });
      const newLogs = text ? [{ role: 'constellation', text: `[Constellation]: ${text}` }, { role: 'story', text: narrative }] : [{ role: 'story', text: narrative }];
      await persistWorld(applyStateUpdates(world, activeChar.id, updates, newLogs));
    } catch (err) { setErrorMsg(err.message); } finally { setBusy(false); }
  }

  async function handleContinue() {
    if (!conn.ok || !activeChar || busy) return;
    const lastStory = [...activeChar.logs].reverse().find((e) => e.role === 'story');
    if (!lastStory) return;
    setBusy(true); setErrorMsg('');
    try {
      const { narrative, updates } = await continueChannelTurn({ apiKey, model: activeModel, world, character: activeChar, lastText: lastStory.text, strictLock, zdr });
      await persistWorld(applyStateUpdates(world, activeChar.id, updates, [{ role: 'story', text: narrative }], false, true));
    } catch (err) { setErrorMsg(err.message); } finally { setBusy(false); }
  }

  async function handleReroll() {
    if (!conn.ok || !activeChar || busy) return;
    const idx = [...activeChar.logs].map((e) => e.role).lastIndexOf('story');
    if (idx < 0) return;
    setBusy(true); setErrorMsg('');
    try {
      const { narrative, updates } = await runChannelTurn({ apiKey, model: activeModel, world, character: { ...activeChar, logs: activeChar.logs.slice(0, idx) }, intervention: null, strictLock, zdr });
      await persistWorld(applyStateUpdates(world, activeChar.id, updates, [{ role: 'story', text: narrative }], true, false));
    } catch (err) { setErrorMsg(err.message); } finally { setBusy(false); }
  }

  async function handlePeekThoughts(targetName) {
    if (!conn.ok || !activeChar || busy || !targetName.trim()) return;
    setShowThoughts(false); setBusy(true); setErrorMsg('');
    try {
      const thought = await peekInnerThoughts({ apiKey, model: activeModel, world, activeChar, targetName: targetName.trim(), strictLock, zdr });
      await updateActiveCharField('logs', (arr) => [...arr, { role: 'thought', text: `[Inner Thoughts — ${targetName.trim()}]\n${thought}` }]);
      setThoughtTarget('');
    } catch (err) { setErrorMsg(err.message); } finally { setBusy(false); }
  }

  async function handleSanctuarySend() {
    if (!conn.ok || !activeChar || busy || !sanctuaryInput.trim()) return;
    const msg = sanctuaryInput.trim();
    setSanctuaryInput(''); setBusy(true); setErrorMsg('');
    try {
      const reply = await runSanctuaryChat({ apiKey, model: activeModel, world, character: activeChar, message: msg, strictLock, zdr });
      await updateActiveCharField('sanctuaryLogs', (arr) => [
        ...(arr || []),
        { role: 'constellation', text: msg },
        { role: 'story', text: reply }
      ]);
    } catch (err) { setErrorMsg(err.message); } finally { setBusy(false); }
  }

  async function handleBoardPost() {
    if (!conn.ok || busy || !boardInput.trim()) return;
    const text = boardInput.trim();
    setBoardInput(''); setBusy(true); setErrorMsg('');
    const myPost = {
      author: isAnonPost ? PLAYER_IDENTITY.anonHandle : PLAYER_IDENTITY.nickname,
      tier: isAnonPost ? 'Anonymous' : PLAYER_IDENTITY.tier,
      text
    };
    try {
      const replies = await runConstellationBoard({ apiKey, model: activeModel, world, postText: text, isAnon: isAnonPost, strictLock, zdr });
      await persistWorld({ ...world, boardPosts: [...(world.boardPosts || []), myPost, ...replies] });
    } catch (err) { setErrorMsg(err.message); } finally { setBusy(false); }
  }

  async function handleNewsPulse() {
    if (!conn.ok || busy) return;
    setBusy(true); setErrorMsg('');
    try {
      const items = await runGlobalNewsPulse({ apiKey, model: activeModel, world, strictLock, zdr });
      if (items.length) {
        const newChron = items.map((i) => `Day ${i.day} News: ${i.headline}`);
        await persistWorld({
          ...world,
          newsFeed: [...items, ...(world.newsFeed || [])],
          chronicle: [...(world.chronicle || []), ...newChron]
        });
      }
    } catch (err) { setErrorMsg(err.message); } finally { setBusy(false); }
  }

  async function handleNewBounty() {
    if (!conn.ok || busy) return;
    setBusy(true); setErrorMsg('');
    try {
      const b = await generateBountyContract({ apiKey, model: activeModel, world, strictLock, zdr });
      if (b) await persistWorld({ ...world, bounties: [b, ...(world.bounties || [])] });
    } catch (err) { setErrorMsg(err.message); } finally { setBusy(false); }
  }

  async function handleSwitchChannel(targetChar) {
    if (!world || busy) return;
    const switched = { ...world, activeCharId: targetChar.id };
    await persistWorld(switched);
    setTab('channel');
    if (conn.ok && targetChar.status === 'Alive' && world.clock > (targetChar.lastActiveClock || 0)) {
      setBusy(true); setErrorMsg('');
      try {
        const { narrative, updates } = await catchUpCharacter({ apiKey, model: activeModel, world: switched, character: targetChar, strictLock, zdr });
        await persistWorld(applyStateUpdates(switched, targetChar.id, updates, [{ role: 'system', text: `[Off-Screen Catch-Up]\n${narrative}` }]));
      } catch (err) { setErrorMsg(err.message); } finally { setBusy(false); }
    }
  }

  async function handleSpawnCustom() {
    const raceObj = RACES.find((r) => r.name === newRace) || RACES[0];
    const classObj = CLASSES.find((c) => c.name === newClass) || CLASSES[0];
    const char = {
      id: crypto.randomUUID(),
      name: newName.trim() || `Survivor-${Math.floor(100 + Math.random() * 900)}`,
      race: raceObj.name, raceRule: raceObj.rule,
      className: classObj.name, classDesc: classObj.desc,
      faction: 'Independent', languages: ['English', 'Rift-Pidgin'],
      background: newBg.trim() || 'Dropped into the expanded US.',
      traits: [], region: newRegion, location: 'Border Waystation',
      inventory: ['Scavenged Pack'], spells: [`Basic ${classObj.name} Technique`],
      injuries: [], relationships: [], mentorId: null, apprenticeIds: [],
      legacySummary: '', status: 'Alive', lastActiveClock: world ? world.clock : 8,
      sanctuaryLogs: [], logs: [{ role: 'system', text: 'Channel opened by Constellation.' }]
    };
    if (world) await persistWorld({ ...world, characters: [...world.characters, char] });
    else setDraftPool([...draftPool, char]);
    setNewName(''); setNewBg(''); setShowSpawn(false);
  }

  async function saveApiSettings() {
    localStorage.setItem('sv_api_key', apiKey.trim());
    localStorage.setItem('sv_model', activeModel);
    localStorage.setItem('sv_strict', String(strictLock));
    localStorage.setItem('sv_zdr', String(zdr));
    const res = await testOpenRouterKey(apiKey);
    setConn(res);
    if (res.ok) setShowSettings(false);
  }

  async function updateActiveCharField(field, updater) {
    if (!world || !activeChar) return;
    await persistWorld({ ...world, characters: world.characters.map((c) => (c.id === activeChar.id ? { ...c, [field]: updater(c[field]) } : c)) });
  }

  function handleExportWorld() {
    if (!world) return;
    const blob = new Blob([JSON.stringify(world, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `SovereignVault-Day${Math.floor(world.clock / 24) + 1}.json`; a.click();
    URL.revokeObjectURL(url);
  }

  function handleImportWorld(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try { await persistWorld(upgradeWorldWithLore(JSON.parse(reader.result))); setShowSettings(false); }
      catch { setErrorMsg('Invalid backup JSON.'); }
    };
    reader.readAsText(file);
  }

  async function handleResetWorld() {
    await deleteWorld('primary');
    setWorld(null);
    setDraftPool([NOTABLE_NPCS[0], generateRandomSurvivor([]), generateRandomSurvivor([])]);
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
          <span>{conn.ok ? 'Connected' : 'Disconnected'}</span>
        </button>
      </header>

      {!world ? (
        <main className="main-area">
          <div className="card">
            <h3>{PLAYER_IDENTITY.nickname}</h3>
            <p className="muted">{PLAYER_IDENTITY.tier} · {PLAYER_IDENTITY.domain}</p>
            <div className="row" style={{ marginTop: 8 }}>
              <button className="secondary" onClick={() => setDraftPool([NOTABLE_NPCS[0], generateRandomSurvivor([]), generateRandomSurvivor([])])}>Reroll Others</button>
              <button className="secondary" onClick={() => setShowSpawn(true)}>+ Custom</button>
            </div>
          </div>
          {draftPool.map((c) => (
            <div className="card" key={c.id}>
              <h3>{c.name}</h3>
              <div><span className="tag">{c.race}</span><span className="tag">{c.className}</span></div>
              <p className="muted">{c.background}</p>
              <button onClick={() => startWorldWithFirstChannel(c.id)}>Tune Into Channel</button>
            </div>
          ))}
        </main>
      ) : (
        <>
          <main className="main-area">
            {errorMsg && <div className="card" style={{ borderColor: 'var(--danger)' }}><strong>Error:</strong> {errorMsg}</div>}

            {tab === 'channel' && activeChar && (
              <>
                <div className="card">
                  <h3>{activeChar.name} {activeChar.status === 'Dead' && <span className="tag dead">DEAD</span>}</h3>
                  <div className="muted">{activeChar.race} · {activeChar.className} · {activeChar.location}</div>
                </div>
                {activeChar.logs.map((entry, idx) => (
                  <div key={idx} className={`feed-entry ${entry.role}`}>
                    {editingIdx === idx ? (
                      <>
                        <textarea rows={4} value={editingText} onChange={(e) => setEditingText(e.target.value)} />
                        <div className="entry-tools">
                          <button className="mini-btn" onClick={() => { updateActiveCharField('logs', (arr) => arr.map((it, i) => (i === idx ? { ...it, text: editingText } : it))); setEditingIdx(null); }}>Save</button>
                          <button className="mini-btn" onClick={() => setEditingIdx(null)}>Cancel</button>
                        </div>
                      </>
                    ) : (
                      <>
                        {entry.text}
                        <div className="entry-tools">
                          <button className="mini-btn" onClick={() => { setEditingIdx(idx); setEditingText(entry.text); }}>Edit</button>
                          <button className="mini-btn" onClick={() => updateActiveCharField('logs', (arr) => arr.filter((_, i) => i !== idx))}>Del</button>
                        </div>
                      </>
                    )}
                  </div>
                ))}
                <div ref={feedEndRef} />
              </>
            )}

            {tab === 'sanctuary' && activeChar && (
              <>
                <div className="card" style={{ borderColor: 'var(--accent)' }}>
                  <h3>Sanctuary — Time Paused</h3>
                  <p className="muted">You pulled <strong>{activeChar.name}</strong> out of {activeChar.location}. The world clock is frozen while you speak 1-on-1.</p>
                </div>
                {(activeChar.sanctuaryLogs || []).map((entry, idx) => (
                  <div key={idx} className={`feed-entry ${entry.role}`}>{entry.text}</div>
                ))}
                <div ref={feedEndRef} />
              </>
            )}

            {tab === 'boards' && (
              <>
                <div className="subtabs">
                  <button className={boardSub === 'constellation' ? '' : 'secondary'} onClick={() => setBoardSub('constellation')}>God Board</button>
                  <button className={boardSub === 'news' ? '' : 'secondary'} onClick={() => setBoardSub('news')}>Global News</button>
                  <button className={boardSub === 'bounties' ? '' : 'secondary'} onClick={() => setBoardSub('bounties')}>Bounties</button>
                </div>

                {boardSub === 'constellation' && (world.boardPosts || []).map((p, i) => (
                  <div className="card" key={i}>
                    <div style={{ marginBottom: 4 }}><strong>{p.author}</strong> <span className="tag">{p.tier}</span></div>
                    <div style={{ fontSize: 13, lineHeight: 1.45 }}>{p.text}</div>
                  </div>
                ))}

                {boardSub === 'news' && (
                  <>
                    <button style={{ width: '100%', marginBottom: 10 }} onClick={handleNewsPulse} disabled={busy}>
                      {busy ? 'Fetching Dispatches...' : 'Update Continental News'}
                    </button>
                    {(world.newsFeed || []).map((n, i) => (
                      <div className="card" key={i}>
                        <h3>Day {n.day}: {n.headline}</h3>
                        <p className="muted">{n.body}</p>
                      </div>
                    ))}
                  </>
                )}

                {boardSub === 'bounties' && (
                  <>
                    <button style={{ width: '100%', marginBottom: 10 }} onClick={handleNewBounty} disabled={busy}>
                      {busy ? 'Generating...' : '+ Generate Bounty / Contract'}
                    </button>
                    {(world.bounties || []).map((b) => (
                      <div className="card" key={b.id}>
                        <h3>{b.title}</h3>
                        <div><span className="tag">{b.issuer}</span><span className="tag">{b.status}</span></div>
                        <p className="muted">Reward: {b.reward}</p>
                      </div>
                    ))}
                  </>
                )}
              </>
            )}

            {tab === 'roster' && (
              <>
                <div className="row" style={{ marginBottom: 10 }}>
                  <button onClick={() => setShowSpawn(true)}>+ Spawn Survivor</button>
                  <button className="secondary" onClick={async () => {
                    const rnd = generateRandomSurvivor(world.characters.map((c) => c.name));
                    rnd.region = REGIONS[0].name; rnd.languages = ['English', 'Rift-Pidgin']; rnd.faction = 'Independent'; rnd.sanctuaryLogs = []; rnd.lastActiveClock = world.clock;
                    await persistWorld({ ...world, characters: [...world.characters, rnd] });
                  }}>+ Random Drop</button>
                </div>
                {world.characters.map((c) => (
                  <div className="card" key={c.id} style={{ borderColor: c.id === world.activeCharId ? 'var(--accent)' : 'var(--border)' }}>
                    <h3>{c.name} {c.id === world.activeCharId ? '(Watching)' : ''} {c.status === 'Dead' && <span className="tag dead">DEAD</span>}</h3>
                    <div><span className="tag">{c.race}</span><span className="tag">{c.className}</span><span className="tag">{c.location}</span></div>
                    <p className="muted">{c.background}</p>
                    <button onClick={() => handleSwitchChannel(c)} disabled={busy}>{c.id === world.activeCharId ? 'Open Feed' : 'Switch Channel'}</button>
                  </div>
                ))}
              </>
            )}

            {tab === 'codex' && activeChar && (
              <>
                <div className="subtabs">
                  <button className={codexSub === 'sheet' ? '' : 'secondary'} onClick={() => setCodexSub('sheet')}>Sheet</button>
                  <button className={codexSub === 'pantheon' ? '' : 'secondary'} onClick={() => setCodexSub('pantheon')}>Pantheon</button>
                  <button className={codexSub === 'bestiary' ? '' : 'secondary'} onClick={() => setCodexSub('bestiary')}>Bestiary</button>
                  <button className={codexSub === 'world' ? '' : 'secondary'} onClick={() => setCodexSub('world')}>World</button>
                </div>

                {codexSub === 'sheet' && (
                  <>
                    <div className="card">
                      <h3>Inventory ({activeChar.name})</h3>
                      <div>{(activeChar.inventory || []).map((it) => <span className="tag" key={it} onClick={() => updateActiveCharField('inventory', (a) => a.filter((x) => x !== it))}>{it} ✕</span>)}</div>
                      <div className="row"><input placeholder="Add item..." value={manualItem} onChange={(e) => setManualItem(e.target.value)} /><button onClick={() => { if (!manualItem.trim()) return; updateActiveCharField('inventory', (a) => [...(a || []), manualItem.trim()]); setManualItem(''); }}>Add</button></div>
                    </div>
                    <div className="card">
                      <h3>Spells & Skills</h3>
                      <div>{(activeChar.spells || []).map((s) => <span className="tag" key={s} onClick={() => updateActiveCharField('spells', (a) => a.filter((x) => x !== s))}>{s} ✕</span>)}</div>
                      <div className="row"><input placeholder="Add spell..." value={manualSpell} onChange={(e) => setManualSpell(e.target.value)} /><button onClick={() => { if (!manualSpell.trim()) return; updateActiveCharField('spells', (a) => [...(a || []), manualSpell.trim()]); setManualSpell(''); }}>Add</button></div>
                    </div>
                    <div className="card">
                      <h3>Languages & Injuries</h3>
                      <div>{(activeChar.languages || []).map((l) => <span className="tag" key={l} onClick={() => updateActiveCharField('languages', (a) => a.filter((x) => x !== l))}>{l} ✕</span>)}</div>
                      <div className="row" style={{ marginBottom: 6 }}><input placeholder="Add language..." value={manualLang} onChange={(e) => setManualLang(e.target.value)} /><button onClick={() => { if (!manualLang.trim()) return; updateActiveCharField('languages', (a) => [...(a || []), manualLang.trim()]); setManualLang(''); }}>Add</button></div>
                      <div>{(activeChar.injuries || []).map((inj) => <span className="tag dead" key={inj} onClick={() => updateActiveCharField('injuries', (a) => a.filter((x) => x !== inj))}>{inj} ✕</span>)}</div>
                      <div className="row"><input placeholder="Add injury..." value={manualInjury} onChange={(e) => setManualInjury(e.target.value)} /><button onClick={() => { if (!manualInjury.trim()) return; updateActiveCharField('injuries', (a) => [...(a || []), manualInjury.trim()]); setManualInjury(''); }}>Add</button></div>
                    </div>
                  </>
                )}

                {codexSub === 'pantheon' && (
                  <>
                    <div className="card" style={{ borderColor: 'var(--accent)' }}>
                      <h3>You: {PLAYER_IDENTITY.nickname}</h3>
                      <p className="muted">{PLAYER_IDENTITY.tier} of {PLAYER_IDENTITY.domain}. {PLAYER_IDENTITY.desc}</p>
                    </div>
                    <div className="card">
                      <h3>Divine Factions</h3>
                      {DIVINE_FACTIONS.map((df) => (
                        <div key={df.id} style={{ marginBottom: 8 }}>
                          <strong>{df.name}</strong> <span className="muted">({df.tiers})</span>
                          <div className="muted">{df.agenda}</div>
                        </div>
                      ))}
                    </div>
                    <div className="card">
                      <h3>Divine Hierarchy</h3>
                      {DIVINE_TIERS.map((dt) => <p className="muted" key={dt.tier}><strong>{dt.tier}:</strong> {dt.desc}</p>)}
                    </div>
                  </>
                )}

                {codexSub === 'bestiary' && BESTIARY.map((b) => (
                  <div className="card" key={b.name}>
                    <h3>{b.name}</h3>
                    <div><span className="tag">{b.type}</span><span className="tag">{b.habitat}</span></div>
                    <p className="muted">{b.note}</p>
                  </div>
                ))}

                {codexSub === 'world' && (
                  <>
                    <div className="card">
                      <h3>World Chronicle</h3>
                      {(world.chronicle || []).map((ev, i) => <p className="muted" key={i}>• {ev}</p>)}
                      <div className="row"><input placeholder="Pin history..." value={manualEvent} onChange={(e) => setManualEvent(e.target.value)} /><button onClick={async () => { if (!manualEvent.trim()) return; await persistWorld({ ...world, chronicle: [...(world.chronicle || []), manualEvent.trim()] }); setManualEvent(''); }}>Pin</button></div>
                    </div>
                    <div className="card">
                      <h3>Factions & Kingdoms</h3>
                      {(world.factions || []).map((f) => <p className="muted" key={f.id}><strong>{f.name}</strong> ({f.leader}): {f.ideology}</p>)}
                    </div>
                  </>
                )}
              </>
            )}
          </main>

          {tab === 'channel' && (
            <div className="control-bar">
              <div className="symbol-bar">
                {SYMBOLS.map((s) => <button key={s.label} className="sym-btn" type="button" onClick={() => insertSymbol(s.open, s.close)}>{s.label}</button>)}
              </div>
              <div className="row">
                <input ref={inputRef} placeholder="Intervene as a Constellation..." value={intervention} onChange={(e) => setIntervention(e.target.value)} disabled={busy} />
                <button onClick={() => handleTurn(true)} disabled={busy || !intervention.trim()}>Send</button>
              </div>
              <div className="row">
                <button style={{ flex: 2 }} className="secondary" onClick={() => handleTurn(false)} disabled={busy}>{busy ? 'Simulating...' : 'Watch Silently'}</button>
                <button style={{ flex: 1 }} className="secondary" onClick={handleContinue} disabled={busy}>Continue</button>
                <button style={{ flex: 1 }} className="secondary" onClick={handleReroll} disabled={busy}>Reroll</button>
                <button style={{ flex: 1 }} className="secondary" onClick={() => setShowThoughts(true)} disabled={busy}>Thoughts</button>
              </div>
            </div>
          )}

          {tab === 'sanctuary' && (
            <div className="control-bar">
              <div className="row">
                <input placeholder={`Speak directly to ${activeChar?.name || 'character'}...`} value={sanctuaryInput} onChange={(e) => setSanctuaryInput(e.target.value)} disabled={busy} />
                <button onClick={handleSanctuarySend} disabled={busy || !sanctuaryInput.trim()}>Speak</button>
              </div>
            </div>
          )}

          {tab === 'boards' && boardSub === 'constellation' && (
            <div className="control-bar">
              <div className="row" style={{ justifyContent: 'space-between' }}>
                <span className="muted">Posting as: <strong>{isAnonPost ? PLAYER_IDENTITY.anonHandle : PLAYER_IDENTITY.nickname}</strong></span>
                <button className="mini-btn" onClick={() => setIsAnonPost(!isAnonPost)}>
                  {isAnonPost ? 'Switch to Public' : 'Go Anonymous (Troll)'}
                </button>
              </div>
              <div className="row">
                <input placeholder="Post to the Constellation Board..." value={boardInput} onChange={(e) => setBoardInput(e.target.value)} disabled={busy} />
                <button onClick={handleBoardPost} disabled={busy || !boardInput.trim()}>Post</button>
              </div>
            </div>
          )}

          <nav className="bottom-nav">
            <button className={`nav-btn ${tab === 'channel' ? 'active' : ''}`} onClick={() => setTab('channel')}>Channel</button>
            <button className={`nav-btn ${tab === 'sanctuary' ? 'active' : ''}`} onClick={() => setTab('sanctuary')}>Sanctuary</button>
            <button className={`nav-btn ${tab === 'boards' ? 'active' : ''}`} onClick={() => setTab('boards')}>Boards</button>
            <button className={`nav-btn ${tab === 'roster' ? 'active' : ''}`} onClick={() => setTab('roster')}>Roster</button>
            <button className={`nav-btn ${tab === 'codex' ? 'active' : ''}`} onClick={() => setTab('codex')}>Codex</button>
          </nav>
        </>
      )}

      {showThoughts && activeChar && (
        <div className="modal-backdrop" onClick={() => setShowThoughts(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Read Inner Thoughts</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 10 }}>
              <button onClick={() => handlePeekThoughts(activeChar.name)}>{activeChar.name} (Active)</button>
              {world.characters.filter((c) => c.id !== activeChar.id).slice(0, 5).map((c) => (
                <button key={c.id} className="secondary" onClick={() => handlePeekThoughts(c.name)}>{c.name}</button>
              ))}
            </div>
            <div className="row">
              <input placeholder="Or type any NPC in scene..." value={thoughtTarget} onChange={(e) => setThoughtTarget(e.target.value)} />
              <button onClick={() => handlePeekThoughts(thoughtTarget)} disabled={!thoughtTarget.trim()}>Read</button>
            </div>
          </div>
        </div>
      )}

      {showSettings && (
        <div className="modal-backdrop" onClick={() => setShowSettings(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>OpenRouter & Unrestricted Routing</h3>
            <p className="muted">Status: {conn.status}</p>
            <input type="password" value={apiKey} onChange={(e) => setApiKey(e.target.value)} placeholder="sk-or-v1-..." style={{ marginBottom: 8 }} />
            <select value={model} onChange={(e) => setModel(e.target.value)} style={{ marginBottom: 8 }}>
              {DEFAULT_MODELS.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
            </select>
            <input value={customModel} onChange={(e) => setCustomModel(e.target.value)} placeholder="Custom Model ID (optional)" style={{ marginBottom: 8 }} />
            <label className="row" style={{ marginBottom: 6, fontSize: 12 }}>
              <input type="checkbox" style={{ width: 'auto' }} checked={strictLock} onChange={(e) => setStrictLock(e.target.checked)} />
              Strict Provider Lock (block fallbacks)
            </label>
            <label className="row" style={{ marginBottom: 10, fontSize: 12 }}>
              <input type="checkbox" style={{ width: 'auto' }} checked={zdr} onChange={(e) => setZdr(e.target.checked)} />
              Zero Data Retention (ZDR only)
            </label>
            <div className="row" style={{ marginBottom: 10 }}>
              <button onClick={saveApiSettings}>Save & Test</button>
              <button className="secondary" onClick={() => setShowSettings(false)}>Close</button>
            </div>
            {world && (
              <>
                <div className="row" style={{ marginBottom: 8 }}>
                  <button className="secondary" onClick={handleExportWorld}>Export .json</button>
                  <label style={{ flex: 1 }}>
                    <input type="file" accept=".json" onChange={handleImportWorld} style={{ display: 'none' }} />
                    <span style={{ display: 'block', textAlign: 'center', padding: '8px', background: 'var(--panel-alt)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12, cursor: 'pointer' }}>Import .json</span>
                  </label>
                </div>
                <button className="danger" onClick={handleResetWorld}>Wipe & Start New World</button>
              </>
            )}
          </div>
        </div>
      )}

      {showSpawn && (
        <div className="modal-backdrop" onClick={() => setShowSpawn(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Create Survivor</h3>
            <input placeholder="Name" value={newName} onChange={(e) => setNewName(e.target.value)} style={{ marginBottom: 8 }} />
            <select value={newRace} onChange={(e) => setNewRace(e.target.value)} style={{ marginBottom: 8 }}>
              {RACES.map((r) => <option key={r.name} value={r.name}>{r.name} ({r.group})</option>)}
            </select>
            <select value={newClass} onChange={(e) => setNewClass(e.target.value)} style={{ marginBottom: 8 }}>
              {CLASSES.map((c) => <option key={c.name} value={c.name}>{c.name} ({c.group})</option>)}
            </select>
            <select value={newRegion} onChange={(e) => setNewRegion(e.target.value)} style={{ marginBottom: 8 }}>
              {REGIONS.map((r) => <option key={r.id} value={r.name}>{r.name}</option>)}
            </select>
            <textarea rows={3} placeholder="Personality & background..." value={newBg} onChange={(e) => setNewBg(e.target.value)} style={{ marginBottom: 10 }} />
            <div className="row">
              <button onClick={handleSpawnCustom}>Add to World</button>
              <button className="secondary" onClick={() => setShowSpawn(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
