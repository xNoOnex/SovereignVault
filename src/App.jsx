import React, { useState, useEffect, useRef } from "react";
import { upgradeWorldWithLore } from "./data/worldLore";
import {
  DEFAULT_MODEL,
  runChannelTurn,
  generateObserveScene,
  generateElapsedCatchUp,
  runSanctuaryChat,
  summarizeSanctuaryVisit,
  generateGlobalNewsDispatch,
  generateRankingUpdate,
  generateMortalBoardChatter,
  generateAmbientGodBoardPost,
  generateIncomingGodDm,
  generateBountyUpdate,
  generateCosmicShift,
  getActiveCalendarEvents
} from "./engine/openRouter";
import BoardsTab from "./components/BoardsTab";
import CodexTab from "./components/CodexTab";
import WorldModals from "./components/WorldModals";

const STORAGE_WORLD_KEY = "sv_world_v3";
const STORAGE_SETTINGS_KEY = "sv_settings_v3";
const ACTIVE_DESCENT_STANCES = ["Actively Descending", "Preparing a Vessel", "Bleeding Through"];
const DEAD_MODELS = [
  "nousresearch/hermes-3-llama-3.1-70b",
  "sao10k/l3.3-euryale-70b"
];

function loadWorld() {
  try {
    const raw = localStorage.getItem(STORAGE_WORLD_KEY);
    if (raw) {
      const upgraded = upgradeWorldWithLore(JSON.parse(raw));
      return {
        ...upgraded,
        lastRealSync: upgraded.lastRealSync || Date.now(),
        lastDescentDay: upgraded.lastDescentDay || upgraded.day
      };
    }
  } catch {}
  const fresh = upgradeWorldWithLore({});
  return { ...fresh, lastRealSync: Date.now(), lastDescentDay: fresh.day };
}

function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_SETTINGS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (!parsed.model || DEAD_MODELS.includes(parsed.model)) {
        parsed.model = DEFAULT_MODEL;
      }
      return parsed;
    }
  } catch {}
  return { apiKey: "", model: DEFAULT_MODEL };
}

export default function App() {
  const [world, setWorld] = useState(loadWorld);
  const [settings, setSettings] = useState(loadSettings);
  const [tab, setTab] = useState("channel");
  const [hasUnreadBoards, setHasUnreadBoards] = useState(false);
  const [autoPilot, setAutoPilot] = useState(false);

  const [activeCharId, setActiveCharId] = useState("gideon-hale");
  const [channelLog, setChannelLog] = useState(() => {
    try {
      const saved = localStorage.getItem("sv_channel_log");
      if (saved) return JSON.parse(saved);
    } catch {}
    return [
      {
        id: "ch-0",
        role: "assistant",
        text: "Station Zero hums quietly inside the twelve brass survey stakes. Inside the Dead-Letter Depot, Gideon Hale checks the seal on a plain manila envelope signed —01, glances briefly toward an empty corner of the room with a barely perceptible nod, and steps out into the dust."
      }
    ];
  });
  const [channelInput, setChannelInput] = useState("");
  const [editingMsgId, setEditingMsgId] = useState(null);
  const [editingText, setEditingText] = useState("");

  const [sanctuaryGuestId, setSanctuaryGuestId] = useState(null);
  const [sanctuaryLog, setSanctuaryLog] = useState([]);
  const [sanctuaryInput, setSanctuaryInput] = useState("");
  const [editingSancId, setEditingSancId] = useState(null);
  const [editingSancText, setEditingSancText] = useState("");

  const [boardSubTab, setBoardSubTab] = useState("constellation");
  const [selectedDmGodId, setSelectedDmGodId] = useState("malakor");
  const [selectedNpcId, setSelectedNpcId] = useState("gideon-hale");

  const [showWorldEditor, setShowWorldEditor] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const channelEndRef = useRef(null);
  const tabRef = useRef(tab);
  tabRef.current = tab;
  const autoCatchupDone = useRef(false);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_WORLD_KEY, JSON.stringify(world)); } catch {}
  }, [world]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_SETTINGS_KEY, JSON.stringify(settings)); } catch {}
  }, [settings]);

  useEffect(() => {
    try { localStorage.setItem("sv_channel_log", JSON.stringify(channelLog)); } catch {}
  }, [channelLog]);

  useEffect(() => {
    channelEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [channelLog, tab]);

  const activeChar = world.npcs.find((n) => n.id === activeCharId) || world.npcs[0];
  const sanctuaryGuest = world.npcs.find((n) => n.id === sanctuaryGuestId) || null;
  const selectedNpc = world.npcs.find((n) => n.id === selectedNpcId) || world.npcs[0];
  const activeEvents = getActiveCalendarEvents(world);

  function markBoardsUnread() {
    if (tabRef.current !== "boards") setHasUnreadBoards(true);
  }

  function advanceClock(baseWorld, addHours) {
    let nextDay = baseWorld.day;
    let nextHour = baseWorld.hour + (Number(addHours) || 0);
    while (nextHour >= 24) {
      nextHour -= 24;
      nextDay += 1;
    }
    return { ...baseWorld, day: nextDay, hour: nextHour, lastRealSync: Date.now() };
  }

  function applyStateUpdate(prevWorld, update) {
    if (!update) return prevWorld;
    const clocked = advanceClock(prevWorld, update.timeAdvanceHours || 0);
    const nextDay = clocked.day;

    let nextNpcs = clocked.npcs.map((n) =>
      n.id === activeCharId
        ? { ...n, location: update.location || n.location, region: update.region || n.region }
        : n
    );
    let nextGods = [...clocked.gods];
    let nextFactions = [...clocked.factions];

    const appendHist = (arr, target, entry) =>
      arr.map((x) =>
        x.name.toLowerCase().includes(target)
          ? { ...x, history: [...(x.history || []), `Day ${nextDay}: ${entry}`] }
          : x
      );

    const setOpinion = (arr, target, about, opinion) =>
      arr.map((x) =>
        x.name.toLowerCase().includes(target)
          ? { ...x, opinions: { ...(x.opinions || {}), [about]: opinion } }
          : x
      );

    (update.historyUpdates || []).forEach((h) => {
      if (!h?.name || !h?.entry) return;
      const t = h.name.toLowerCase();
      if (h.targetType === "npc") nextNpcs = appendHist(nextNpcs, t, h.entry);
      if (h.targetType === "god") nextGods = appendHist(nextGods, t, h.entry);
      if (h.targetType === "faction") nextFactions = appendHist(nextFactions, t, h.entry);
    });

    (update.opinionUpdates || []).forEach((o) => {
      if (!o?.name || !o?.about || !o?.opinion) return;
      const t = o.name.toLowerCase();
      if (o.targetType === "npc") nextNpcs = setOpinion(nextNpcs, t, o.about, o.opinion);
      if (o.targetType === "god") nextGods = setOpinion(nextGods, t, o.about, o.opinion);
      if (o.targetType === "faction") nextFactions = setOpinion(nextFactions, t, o.about, o.opinion);
    });

    const nextChronicle = update.chronicleEntry
      ? [...(clocked.chronicle || []), `Day ${nextDay}: ${update.chronicleEntry}`]
      : clocked.chronicle;

    return { ...clocked, npcs: nextNpcs, gods: nextGods, factions: nextFactions, chronicle: nextChronicle };
  }

  function applyCosmicShift(w, shift) {
    if (!shift?.type) return w;
    const timeStr = `Day ${w.day} · ${String(w.hour).padStart(2, "0")}:00`;
    let nextGods = [...w.gods];

    if (shift.type === "birth" && shift.newGod?.name) {
      const ng = shift.newGod;
      const newEntry = {
        id: `god-${Date.now()}`,
        name: ng.name,
        tier: ng.tier || "Undergod",
        domain: ng.domain || "Unknown",
        realm: ng.realm || "The Under-Weave",
        descentStance: ng.descentStance || "Semi-Manifested",
        descentProgress: Number(ng.descentProgress) || 35,
        sanctuary: ng.sanctuary || { name: "Unformed Pocket", description: "A newly crystallized sanctuary." },
        backstory: ng.backstory || shift.summary,
        skills: ng.skills || ["Newborn Spark"],
        history: [`Day ${w.day}: Formed during a cosmic shift. ${shift.summary}`],
        opinions: {}
      };
      nextGods = [...nextGods, newEntry];
    } else if (shift.type === "death" && shift.deadGodName) {
      const target = shift.deadGodName.toLowerCase();
      nextGods = nextGods.map((g) =>
        !g.isPlayer && g.tier !== "Primordial God" && g.name.toLowerCase().includes(target)
          ? {
              ...g,
              deceased: true,
              causeOfDeath: shift.cause || shift.summary,
              history: [...(g.history || []), `Day ${w.day}: Deceased — ${shift.cause || shift.summary}`]
            }
          : g
      );
    } else if (shift.type === "transfer" && shift.fromGodName && shift.toGodName) {
      const fromT = shift.fromGodName.toLowerCase();
      const toT = shift.toGodName.toLowerCase();
      const mode = shift.willing ? "willingly transferred" : "forcibly usurped";
      nextGods = nextGods.map((g) => {
        if (!g.isPlayer && g.tier !== "Primordial God" && g.name.toLowerCase().includes(fromT)) {
          return {
            ...g,
            deceased: Boolean(shift.fromDies),
            causeOfDeath: shift.fromDies ? `Power ${mode} by ${shift.toGodName}` : g.causeOfDeath,
            descentProgress: Math.max(0, (g.descentProgress || 0) - 25),
            history: [...(g.history || []), `Day ${w.day}: Domain ${mode} to ${shift.toGodName}.`]
          };
        }
        if (g.name.toLowerCase().includes(toT)) {
          return {
            ...g,
            domain: shift.gainedDomain ? `${g.domain} & ${shift.gainedDomain}` : g.domain,
            descentProgress: Math.min(100, (g.descentProgress || 0) + 15),
            history: [...(g.history || []), `Day ${w.day}: Absorbed power from ${shift.fromGodName} (${mode}).`]
          };
        }
        return g;
      });
    }

    const newsItem = {
      id: `news-cosmic-${Date.now()}`,
      headline: shift.headline || "COSMIC SHIFT DETECTED IN THE PANTHEON",
      region: "Cosmic / Global",
      body: shift.summary || "The divine balance has shifted.",
      time: timeStr
    };

    return {
      ...w,
      gods: nextGods,
      lastCosmicDay: w.day,
      lastCosmicHour: w.hour,
      globalNews: [newsItem, ...(w.globalNews || [])].slice(0, 20),
      chronicle: [...(w.chronicle || []), `Day ${w.day} [Cosmic Shift]: ${shift.summary}`]
    };
  }

  function runBackgroundTicks(prevWorld, nextWorld) {
    let workingWorld = nextWorld;
    const thresholdCrossers = [];

    const daysSinceDescent = nextWorld.day - (prevWorld.lastDescentDay || prevWorld.day);
    if (daysSinceDescent >= 2) {
      const steps = Math.floor(daysSinceDescent / 2);
      const tickedGods = nextWorld.gods.map((g) => {
        if (g.isPlayer || g.deceased || !ACTIVE_DESCENT_STANCES.includes(g.descentStance)) return g;
        const oldVal = g.descentProgress || 0;
        const bump = Math.min(100, oldVal + steps * (Math.random() < 0.5 ? 1 : 2));
        [50, 75, 90].forEach((th) => {
          if (oldVal < th && bump >= th) thresholdCrossers.push({ god: { ...g, descentProgress: bump }, th });
        });
        return { ...g, descentProgress: bump };
      });
      workingWorld = { ...workingWorld, gods: tickedGods, lastDescentDay: nextWorld.day };
      setWorld(workingWorld);
    }

    const timeStr = `Day ${workingWorld.day} · ${String(workingWorld.hour).padStart(2, "0")}:00`;
    const fireGodDm = (god, reason) => {
      generateIncomingGodDm({ apiKey: settings.apiKey, model: settings.model, world: workingWorld, god, reason })
        .then((msg) => {
          if (!msg) return;
          setWorld((w) => ({
            ...w,
            godDms: {
              ...(w.godDms || {}),
              [god.id]: [...(w.godDms?.[god.id] || []), { id: `dma-${Date.now()}`, sender: god.name, text: msg, time: timeStr }]
            }
          }));
          markBoardsUnread();
        })
        .catch(() => {});
    };

    if (thresholdCrossers.length > 0) {
      const { god, th } = thresholdCrossers[0];
      fireGodDm(god, `Descent progress just crossed ${th}%`);
    } else if ((workingWorld.chronicle?.length || 0) > (prevWorld.chronicle?.length || 0)) {
      const pool = workingWorld.gods.filter((g) => !g.isPlayer && !g.deceased);
      const pick = pool[Math.floor(Math.random() * pool.length)];
      if (pick) fireGodDm(pick, "Major Chronicle event occurred");
    }

    const totalH = workingWorld.day * 24 + workingWorld.hour;

    const lastNewsH = (prevWorld.lastNewsDay || prevWorld.day) * 24 + (prevWorld.lastNewsHour || 0);
    if (totalH - lastNewsH >= 6) {
      generateGlobalNewsDispatch({ apiKey: settings.apiKey, model: settings.model, world: workingWorld })
        .then((d) => {
          if (!d) return;
          setWorld((w) => ({ ...w, lastNewsDay: w.day, lastNewsHour: w.hour, globalNews: [d, ...(w.globalNews || [])].slice(0, 20) }));
          markBoardsUnread();
        })
        .catch(() => {});
    }

    const lastMortalH = (prevWorld.lastMortalDay || prevWorld.day) * 24 + (prevWorld.lastMortalHour || 0);
    if (totalH - lastMortalH >= 8) {
      generateMortalBoardChatter({ apiKey: settings.apiKey, model: settings.model, world: workingWorld })
        .then((posts) => {
          if (!posts?.length) return;
          setWorld((w) => ({ ...w, lastMortalDay: w.day, lastMortalHour: w.hour, mortalBoard: [...posts, ...(w.mortalBoard || [])].slice(0, 30) }));
          markBoardsUnread();
        })
        .catch(() => {});
    }

    const lastGodBoardH = (prevWorld.lastGodBoardDay || prevWorld.day) * 24 + (prevWorld.lastGodBoardHour || 0);
    if (totalH - lastGodBoardH >= 10) {
      generateAmbientGodBoardPost({ apiKey: settings.apiKey, model: settings.model, world: workingWorld })
        .then((posts) => {
          if (!posts?.length) return;
          setWorld((w) => ({ ...w, lastGodBoardDay: w.day, lastGodBoardHour: w.hour, boardPosts: [...(w.boardPosts || []), ...posts].slice(-30) }));
          markBoardsUnread();
        })
        .catch(() => {});
    }

    const lastRankH = (prevWorld.lastRankingDay || prevWorld.day) * 24 + (prevWorld.lastRankingHour || 0);
    if (totalH - lastRankH >= 12) {
      generateRankingUpdate({ apiKey: settings.apiKey, model: settings.model, world: workingWorld })
        .then((r) => {
          if (!r) return;
          setWorld((w) => ({ ...w, lastRankingDay: w.day, lastRankingHour: w.hour, rankings: r }));
          markBoardsUnread();
        })
        .catch(() => {});
    }

    const lastBountyH = (prevWorld.lastBountyDay || prevWorld.day) * 24 + (prevWorld.lastBountyHour || 0);
    if (totalH - lastBountyH >= 18) {
      generateBountyUpdate({ apiKey: settings.apiKey, model: settings.model, world: workingWorld })
        .then((b) => {
          if (!b) return;
          setWorld((w) => ({ ...w, lastBountyDay: w.day, lastBountyHour: w.hour, bounties: [b, ...(w.bounties || [])].slice(0, 15) }));
          markBoardsUnread();
        })
        .catch(() => {});
    }

    const lastCosmicH = (prevWorld.lastCosmicDay || prevWorld.day) * 24 + (prevWorld.lastCosmicHour || 0);
    if (totalH - lastCosmicH >= 24) {
      generateCosmicShift({ apiKey: settings.apiKey, model: settings.model, world: workingWorld })
        .then((shift) => {
          if (!shift?.type) return;
          setWorld((w) => applyCosmicShift(w, shift));
          markBoardsUnread();
        })
        .catch(() => {});
    }
  }

  async function handleSendChannel(overridePrompt = null, silentUser = false) {
    const text = (overridePrompt !== null ? overridePrompt : channelInput).trim();
    if (!text || busy) return;
    setErrorMsg("");
    const nextLog = silentUser
      ? channelLog
      : [...channelLog, { id: `u-${Date.now()}`, role: "user", text }];
    if (!silentUser) {
      setChannelLog(nextLog);
      setChannelInput("");
    }
    setBusy(true);

    try {
      const { cleanText, stateUpdate } = await runChannelTurn({
        apiKey: settings.apiKey,
        model: settings.model,
        world,
        activeChar,
        history: nextLog,
        userInput: text
      });
      setChannelLog((prev) => [...prev, { id: `a-${Date.now()}`, role: "assistant", text: cleanText }]);
      const updatedWorld = applyStateUpdate(world, stateUpdate);
      setWorld(updatedWorld);
      runBackgroundTicks(world, updatedWorld);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleObserve() {
    if (busy) return;
    setErrorMsg("");
    setBusy(true);
    try {
      const { cleanText } = await generateObserveScene({
        apiKey: settings.apiKey,
        model: settings.model,
        world,
        activeChar,
        history: channelLog
      });
      setChannelLog((prev) => [
        ...prev,
        { id: `obs-${Date.now()}`, role: "assistant", text: cleanText }
      ]);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleUpdateToNow(forcedHours = null) {
    if (busy) return;
    setErrorMsg("");
    setBusy(true);
    const rawHours = Math.floor((Date.now() - (world.lastRealSync || Date.now())) / 3600000);
    const elapsedHours = forcedHours || Math.min(168, Math.max(1, rawHours));
    const advancedWorld = advanceClock(world, elapsedHours);

    try {
      const { cleanText, stateUpdate } = await generateElapsedCatchUp({
        apiKey: settings.apiKey,
        model: settings.model,
        world: advancedWorld,
        activeChar,
        history: channelLog,
        elapsedHours
      });
      setChannelLog((prev) => [
        ...prev,
        { id: `sync-sys-${Date.now()}`, role: "system", text: `[Synced +${elapsedHours}h → Day ${advancedWorld.day} · ${String(advancedWorld.hour).padStart(2, "0")}:00]` },
        { id: `sync-a-${Date.now()}`, role: "assistant", text: cleanText }
      ]);
      const finalWorld = applyStateUpdate(advancedWorld, { ...(stateUpdate || {}), timeAdvanceHours: 0 });
      setWorld(finalWorld);
      runBackgroundTicks(world, finalWorld);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setBusy(false);
    }
  }

  // Auto-catchup when reopening the app after 1+ real hours
  useEffect(() => {
    if (autoCatchupDone.current || !settings.apiKey) return;
    const rawHours = Math.floor((Date.now() - (world.lastRealSync || Date.now())) / 3600000);
    if (rawHours >= 1) {
      autoCatchupDone.current = true;
      handleUpdateToNow();
    } else {
      autoCatchupDone.current = true;
    }
  }, [settings.apiKey]);

  // Idle Auto-Pilot while app is open
  useEffect(() => {
    if (!autoPilot || !settings.apiKey) return;
    const id = setInterval(() => {
      if (busy || tabRef.current !== "channel") return;
      const prompts = [
        "Continue the scene naturally as a silent observer. Let the character act on their own.",
        "Generate a grounded slice-of-life moment—maintenance, a meal, local chatter, or quiet travel.",
        "Introduce a minor local street encounter or overheard rumor at their current location."
      ];
      const pick = prompts[Math.floor(Math.random() * prompts.length)];
      handleSendChannel(pick, true);
    }, 45000);
    return () => clearInterval(id);
  }, [autoPilot, busy, settings.apiKey, world, channelLog]);

  function pullIntoSanctuary(npcId) {
    const npc = world.npcs.find((n) => n.id === npcId);
    if (!npc) return;
    setSanctuaryGuestId(npcId);
    setSanctuaryLog([
      {
        id: `s-${Date.now()}`,
        role: "system",
        text: `Time freezes outside. ${npc.name} stands in The Still Room—monochrome, dust suspended in mid-air, total silence until you permit sound.`
      }
    ]);
    setTab("sanctuary");
  }

  async function handleSendSanctuary() {
    if (!sanctuaryInput.trim() || !sanctuaryGuest || busy) return;
    setErrorMsg("");
    const text = sanctuaryInput.trim();
    const nextLog = [...sanctuaryLog, { id: `su-${Date.now()}`, role: "user", text }];
    setSanctuaryLog(nextLog);
    setSanctuaryInput("");
    setBusy(true);
    try {
      const reply = await runSanctuaryChat({
        apiKey: settings.apiKey,
        model: settings.model,
        world,
        guestChar: sanctuaryGuest,
        history: nextLog,
        userInput: text
      });
      setSanctuaryLog((prev) => [...prev, { id: `sa-${Date.now()}`, role: "assistant", text: reply }]);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleReturnFromSanctuary() {
    if (!sanctuaryGuest || busy) return;
    setBusy(true);
    try {
      let summary = `${sanctuaryGuest.name} returned from The Still Room.`;
      if (sanctuaryLog.length > 1 && settings.apiKey) {
        summary = await summarizeSanctuaryVisit({
          apiKey: settings.apiKey,
          model: settings.model,
          guestChar: sanctuaryGuest,
          history: sanctuaryLog
        });
      }
      setChannelLog((prev) => [
        ...prev,
        { id: `smem-${Date.now()}`, role: "system", text: `[Sanctuary Memory — ${sanctuaryGuest.name}]: ${summary}` }
      ]);
      setWorld((w) => ({
        ...w,
        npcs: w.npcs.map((n) =>
          n.id === sanctuaryGuest.id
            ? { ...n, history: [...(n.history || []), `Day ${w.day} (Sanctuary): ${summary}`] }
            : n
        )
      }));
      setSanctuaryGuestId(null);
      setSanctuaryLog([]);
      setTab("channel");
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="app-shell">
      <header className="top-bar">
        <div>
          <div className="brand-title">SovereignVault</div>
          <div className="clock-sub">Day {world.day} · {String(world.hour).padStart(2, "0")}:00</div>
        </div>
        <div className="top-actions">
          <button className="pill-btn" onClick={() => setShowWorldEditor(true)}>World Editor</button>
          <button className={`pill-btn ${settings.apiKey ? "connected" : ""}`} onClick={() => setShowSettings(true)}>
            {settings.apiKey ? "● Connected" : "○ API Key"}
          </button>
        </div>
      </header>

      {errorMsg && (
        <div className="error-banner" onClick={() => setErrorMsg("")}>{errorMsg} (tap to dismiss)</div>
      )}

      <main className="main-scroll">
        {tab === "channel" && (
          <div className="pane">
            <div className="card compact-row">
              <label className="small-label">POV:</label>
              <select value={activeCharId} onChange={(e) => setActiveCharId(e.target.value)} className="select-input">
                {world.npcs.map((n) => (
                  <option key={n.id} value={n.id}>{n.name} — {n.location}</option>
                ))}
              </select>
              <button className="mini-btn" onClick={() => handleUpdateToNow()} disabled={busy}>
                {busy ? "..." : "Update"}
              </button>
              <button className="mini-btn" onClick={() => pullIntoSanctuary(activeCharId)}>Pull</button>
            </div>

            {activeEvents.length > 0 && (
              <div className="event-banner">
                <strong>Active Event:</strong> {activeEvents.map((e) => e.name).join(" · ")}
              </div>
            )}

            <div className="feed">
              {channelLog.map((m) => (
                <div key={m.id} className={`msg-card ${m.role}`}>
                  {editingMsgId === m.id ? (
                    <div className="edit-box">
                      <textarea value={editingText} onChange={(e) => setEditingText(e.target.value)} rows={4} />
                      <div className="row-gap">
                        <button className="mini-btn" onClick={() => { setChannelLog((p) => p.map((x) => x.id === m.id ? { ...x, text: editingText } : x)); setEditingMsgId(null); }}>Save</button>
                        <button className="mini-btn" onClick={() => setEditingMsgId(null)}>Cancel</button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="msg-text">{m.text}</div>
                      <div className="msg-tools">
                        <button onClick={() => { setEditingMsgId(m.id); setEditingText(m.text); }}>Edit</button>
                        <button onClick={() => setChannelLog((p) => p.filter((x) => x.id !== m.id))}>Del</button>
                      </div>
                    </>
                  )}
                </div>
              ))}
              <div ref={channelEndRef} />
            </div>

            <div className="observer-bar">
              <button className="mini-btn" disabled={busy} onClick={handleObserve}>
                Observe
              </button>
              <button
                className="mini-btn"
                disabled={busy}
                onClick={() =>
                  handleSendChannel("Continue the scene naturally as a silent observer. Let the story unfold on its own.", true)
                }
              >
                Continue
              </button>
              <button
                className="mini-btn"
                disabled={busy}
                onClick={() =>
                  handleSendChannel("Write a grounded slice-of-life downtime scene—gear maintenance, a meal, local bar chatter, weather, or off-the-clock letters.", true)
                }
              >
                Slice of Life
              </button>
              <button
                className="mini-btn"
                disabled={busy}
                onClick={() =>
                  handleSendChannel("Introduce a random local street encounter, traveler, or overheard rumor at their current location.", true)
                }
              >
                Encounter
              </button>
              <button
                className="mini-btn"
                disabled={busy}
                onClick={() => handleUpdateToNow(4)}
              >
                Skip 4h
              </button>
              <button
                className={`mini-btn ${autoPilot ? "active-pill" : ""}`}
                onClick={() => setAutoPilot((v) => !v)}
              >
                {autoPilot ? "● Auto-Pilot" : "○ Auto-Pilot"}
              </button>
            </div>

            <div className="composer">
              <input
                value={channelInput}
                onChange={(e) => setChannelInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendChannel()}
                placeholder="Direct the scene, whisper, or advance time..."
                disabled={busy}
              />
              <button className="primary-btn" onClick={() => handleSendChannel()} disabled={busy}>{busy ? "..." : "Send"}</button>
            </div>
          </div>
        )}

        {tab === "sanctuary" && (
          <div className="pane">
            <div className="card">
              <div className="section-title">The Still Room (Primordial Sanctuary)</div>
              <p className="muted">Monochrome expanse outside time. Guests cannot leave or narrate outside fights.</p>
              {!sanctuaryGuest ? (
                <select className="select-input" defaultValue="" onChange={(e) => e.target.value && pullIntoSanctuary(e.target.value)}>
                  <option value="">Pull a mortal into Sanctuary...</option>
                  {world.npcs.map((n) => <option key={n.id} value={n.id}>{n.name} ({n.title})</option>)}
                </select>
              ) : (
                <div className="row-gap space-between">
                  <span><strong>Guest:</strong> {sanctuaryGuest.name}</span>
                  <button className="danger-btn" onClick={handleReturnFromSanctuary} disabled={busy}>Return to World</button>
                </div>
              )}
            </div>

            {sanctuaryGuest && (
              <>
                <div className="feed">
                  {sanctuaryLog.map((m) => (
                    <div key={m.id} className={`msg-card ${m.role}`}>
                      {editingSancId === m.id ? (
                        <div className="edit-box">
                          <textarea value={editingSancText} onChange={(e) => setEditingSancText(e.target.value)} rows={3} />
                          <div className="row-gap">
                            <button className="mini-btn" onClick={() => { setSanctuaryLog((p) => p.map((x) => x.id === m.id ? { ...x, text: editingSancText } : x)); setEditingSancId(null); }}>Save</button>
                            <button className="mini-btn" onClick={() => setEditingSancId(null)}>Cancel</button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="msg-text">{m.text}</div>
                          <div className="msg-tools">
                            <button onClick={() => { setEditingSancId(m.id); setEditingSancText(m.text); }}>Edit</button>
                            <button onClick={() => setSanctuaryLog((p) => p.filter((x) => x.id !== m.id))}>Del</button>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
                <div className="composer">
                  <input
                    value={sanctuaryInput}
                    onChange={(e) => setSanctuaryInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSendSanctuary()}
                    placeholder={`Speak to ${sanctuaryGuest.name} in The Still Room...`}
                    disabled={busy}
                  />
                  <button className="primary-btn" onClick={handleSendSanctuary} disabled={busy}>{busy ? "..." : "Speak"}</button>
                </div>
              </>
            )}
          </div>
        )}

        {tab === "boards" && (
          <BoardsTab
            world={world}
            setWorld={setWorld}
            settings={settings}
            busy={busy}
            setBusy={setBusy}
            setErrorMsg={setErrorMsg}
            boardSubTab={boardSubTab}
            setBoardSubTab={setBoardSubTab}
            selectedDmGodId={selectedDmGodId}
            setSelectedDmGodId={setSelectedDmGodId}
          />
        )}

        {tab === "roster" && (
          <div className="pane">
            <div className="card compact-row">
              <select className="select-input" value={selectedNpcId} onChange={(e) => setSelectedNpcId(e.target.value)}>
                {world.npcs.map((n) => <option key={n.id} value={n.id}>{n.name} — {n.region}</option>)}
              </select>
            </div>
            {selectedNpc && (
              <div className="card">
                <div className="card-head">
                  <strong>{selectedNpc.name}</strong>
                  <span className="badge">{selectedNpc.species}</span>
                </div>
                <div className="tiny-muted">{selectedNpc.title} · Age {selectedNpc.age} · {selectedNpc.faction}</div>
                <div className="tiny-muted">Location: {selectedNpc.location} ({selectedNpc.region})</div>
                <div className="row-gap" style={{ marginTop: 10 }}>
                  <button className="primary-btn" onClick={() => { setActiveCharId(selectedNpc.id); setTab("channel"); }}>Watch in Channel</button>
                  <button className="mini-btn" onClick={() => pullIntoSanctuary(selectedNpc.id)}>Pull to Sanctuary</button>
                </div>
                <h4>Personality</h4>
                <p className="msg-text">{selectedNpc.personality}</p>
                <h4>Abilities</h4>
                <ul className="bullet-list">{(selectedNpc.abilities || []).map((a, i) => <li key={i}>{a}</li>)}</ul>
                <h4>Living History</h4>
                <ul className="bullet-list">{(selectedNpc.history || []).map((h, i) => <li key={i}>{h}</li>)}</ul>
                <h4>Opinions</h4>
                <ul className="bullet-list">
                  {Object.entries(selectedNpc.opinions || {}).map(([k, v]) => <li key={k}><strong>{k}:</strong> {v}</li>)}
                </ul>
              </div>
            )}
          </div>
        )}

        {tab === "codex" && (
          <CodexTab
            world={world}
            setWorld={setWorld}
            settings={settings}
            busy={busy}
            setBusy={setBusy}
            setErrorMsg={setErrorMsg}
            onOpenGodDm={(godId) => {
              setSelectedDmGodId(godId);
              setBoardSubTab("dms");
              setTab("boards");
              setHasUnreadBoards(false);
            }}
          />
        )}
      </main>

      <nav className="bottom-nav">
        {[
          ["channel", "Channel"],
          ["sanctuary", "Sanctuary"],
          ["boards", hasUnreadBoards ? "Boards •" : "Boards"],
          ["roster", "Roster"],
          ["codex", "Codex"]
        ].map(([k, l]) => (
          <button
            key={k}
            className={tab === k ? "active" : ""}
            onClick={() => {
              setTab(k);
              if (k === "boards") setHasUnreadBoards(false);
            }}
          >
            {l}
          </button>
        ))}
      </nav>

      <WorldModals
        world={world}
        setWorld={setWorld}
        settings={settings}
        setSettings={setSettings}
        showWorldEditor={showWorldEditor}
        setShowWorldEditor={setShowWorldEditor}
        showSettings={showSettings}
        setShowSettings={setShowSettings}
        storageWorldKey={STORAGE_WORLD_KEY}
      />
    </div>
  );
}
