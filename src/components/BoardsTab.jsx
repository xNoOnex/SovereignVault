import React, { useState, useEffect } from "react";
import {
  runBoardReplies,
  generateAmbientGodBoardPost,
  runGodDm,
  generateIncomingGodDm,
  generateGlobalNewsDispatch,
  generateRankingUpdate,
  generateMortalBoardChatter
} from "../engine/openRouter";

export default function BoardsTab({
  world,
  setWorld,
  settings,
  busy,
  setBusy,
  setErrorMsg,
  boardSubTab,
  setBoardSubTab,
  selectedDmGodId,
  setSelectedDmGodId
}) {
  const [boardInput, setBoardInput] = useState("");
  const [postAsAnon, setPostAsAnon] = useState(false);
  const [dmInput, setDmInput] = useState("");
  const [mortalInput, setMortalInput] = useState("");
  const [liveWatch, setLiveWatch] = useState(false);

  const timeStr = `Day ${world.day} · ${String(world.hour).padStart(2, "0")}:00`;

  async function handlePostBoard() {
    if (!boardInput.trim() || busy) return;
    setErrorMsg("");
    const text = boardInput.trim();
    const newPost = {
      id: `cb-${Date.now()}`,
      author: postAsAnon ? "Anonymous" : "[The Quiet Before the First Word]",
      tier: postAsAnon ? "Unknown" : "Primordial God",
      text,
      time: timeStr
    };
    const nextPosts = [...(world.boardPosts || []), newPost];
    setWorld((w) => ({ ...w, boardPosts: nextPosts }));
    setBoardInput("");
    setBusy(true);
    try {
      const replies = await runBoardReplies({
        apiKey: settings.apiKey,
        model: settings.model,
        world,
        recentPosts: nextPosts,
        userPost: text,
        asAnonymous: postAsAnon
      });
      if (replies.length) {
        setWorld((w) => ({
          ...w,
          boardPosts: [
            ...(w.boardPosts || []),
            ...replies.map((r, i) => ({
              id: `cbr-${Date.now()}-${i}`,
              author: r.author,
              tier: r.tier,
              text: r.text,
              time: timeStr
            }))
          ].slice(-40)
        }));
      }
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleWatchGodBoard() {
    if (busy) return;
    setBusy(true);
    setErrorMsg("");
    try {
      const posts = await generateAmbientGodBoardPost({
        apiKey: settings.apiKey,
        model: settings.model,
        world
      });
      if (posts?.length) {
        setWorld((w) => ({
          ...w,
          boardPosts: [...(w.boardPosts || []), ...posts].slice(-40)
        }));
      }
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleSendGodDm() {
    const god = world.gods.find((g) => g.id === selectedDmGodId);
    if (!god || !dmInput.trim() || busy) return;
    setErrorMsg("");
    const text = dmInput.trim();
    const nextThread = [
      ...(world.godDms?.[god.id] || []),
      { id: `dm-${Date.now()}`, sender: "You", text, time: timeStr }
    ];
    setWorld((w) => ({ ...w, godDms: { ...(w.godDms || {}), [god.id]: nextThread } }));
    setDmInput("");
    setBusy(true);
    try {
      const reply = await runGodDm({
        apiKey: settings.apiKey,
        model: settings.model,
        world,
        god,
        dmHistory: nextThread,
        userMessage: text
      });
      setWorld((w) => ({
        ...w,
        godDms: {
          ...(w.godDms || {}),
          [god.id]: [
            ...(w.godDms?.[god.id] || []),
            { id: `dmr-${Date.now()}`, sender: god.name, text: reply, time: timeStr }
          ]
        }
      }));
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleTriggerIncomingDm() {
    const god = world.gods.find((g) => g.id === selectedDmGodId);
    if (!god || busy) return;
    setBusy(true);
    setErrorMsg("");
    try {
      const text = await generateIncomingGodDm({
        apiKey: settings.apiKey,
        model: settings.model,
        world,
        god
      });
      setWorld((w) => ({
        ...w,
        godDms: {
          ...(w.godDms || {}),
          [god.id]: [
            ...(w.godDms?.[god.id] || []),
            { id: `dmi-${Date.now()}`, sender: god.name, text, time: timeStr }
          ]
        }
      }));
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handlePostMortalBoard(pullOnly = false) {
    if (busy) return;
    setBusy(true);
    setErrorMsg("");
    const text = pullOnly ? "" : mortalInput.trim();
    if (text) {
      setWorld((w) => ({
        ...w,
        mortalBoard: [
          { id: `mbu-${Date.now()}`, author: "Anonymous (Switchboard)", tag: "Rumor", text, time: timeStr },
          ...(w.mortalBoard || [])
        ]
      }));
      setMortalInput("");
    }
    try {
      const posts = await generateMortalBoardChatter({
        apiKey: settings.apiKey,
        model: settings.model,
        world,
        userPost: text
      });
      if (posts.length) {
        setWorld((w) => ({ ...w, mortalBoard: [...posts, ...(w.mortalBoard || [])].slice(0, 40) }));
      }
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    if (!liveWatch || !settings.apiKey) return;
    if (boardSubTab !== "constellation" && boardSubTab !== "mortal") return;
    const id = setInterval(() => {
      if (busy) return;
      if (boardSubTab === "constellation") handleWatchGodBoard();
      if (boardSubTab === "mortal") handlePostMortalBoard(true);
    }, 20000);
    return () => clearInterval(id);
  }, [liveWatch, busy, boardSubTab, settings.apiKey, world]);

  return (
    <div className="pane">
      <div className="subtabs">
        {[
          ["constellation", "God Board"],
          ["dms", "God DMs"],
          ["rankings", "Rankings"],
          ["mortal", "Switchboard"],
          ["news", "News"]
        ].map(([key, label]) => (
          <button
            key={key}
            className={boardSubTab === key ? "active" : ""}
            onClick={() => {
              setBoardSubTab(key);
              if (key !== "constellation" && key !== "mortal") setLiveWatch(false);
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {boardSubTab === "constellation" && (
        <>
          <div className="feed">
            {(world.boardPosts || []).map((p) => (
              <div key={p.id} className="card">
                <div className="card-head">
                  <strong>{p.author}</strong>
                  <span className="badge">{p.tier}</span>
                </div>
                <p className="msg-text">{p.text}</p>
                <div className="tiny-muted">{p.time}</div>
              </div>
            ))}
          </div>
          <div className="observer-bar">
            <button className="mini-btn" disabled={busy} onClick={handleWatchGodBoard}>
              {busy ? "..." : "Watch Next"}
            </button>
            <button
              className={`mini-btn ${liveWatch ? "active-pill" : ""}`}
              onClick={() => setLiveWatch((v) => !v)}
            >
              {liveWatch ? "● Live Watch" : "○ Live Watch"}
            </button>
            <button className="mini-btn" onClick={() => setPostAsAnon((v) => !v)}>
              {postAsAnon ? "As: Anon" : "As: Primordial"}
            </button>
          </div>
          <div className="composer">
            <input
              value={boardInput}
              onChange={(e) => setBoardInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handlePostBoard()}
              placeholder="Post to the Constellation Board..."
              disabled={busy}
            />
            <button className="primary-btn" onClick={handlePostBoard} disabled={busy}>
              {busy ? "..." : "Post"}
            </button>
          </div>
        </>
      )}

      {boardSubTab === "dms" && (
        <>
          <div className="card compact-row">
            <select
              className="select-input"
              value={selectedDmGodId}
              onChange={(e) => setSelectedDmGodId(e.target.value)}
            >
              {world.gods.filter((g) => !g.isPlayer && !g.deceased).map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name} ({g.tier})
                </option>
              ))}
            </select>
            <button className="mini-btn" onClick={handleTriggerIncomingDm} disabled={busy}>
              Pull DM
            </button>
          </div>
          <div className="feed">
            {(world.godDms?.[selectedDmGodId] || []).map((m) => (
              <div key={m.id} className={`msg-card ${m.sender === "You" ? "user" : "assistant"}`}>
                <div className="tiny-muted">
                  <strong>{m.sender}</strong> · {m.time}
                </div>
                <div className="msg-text">{m.text}</div>
              </div>
            ))}
          </div>
          <div className="composer">
            <input
              value={dmInput}
              onChange={(e) => setDmInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendGodDm()}
              placeholder="Send private divine DM..."
              disabled={busy}
            />
            <button className="primary-btn" onClick={handleSendGodDm} disabled={busy}>
              {busy ? "..." : "Send"}
            </button>
          </div>
        </>
      )}

      {boardSubTab === "rankings" && (
        <div className="feed">
          <div className="row-gap space-between">
            <div className="section-title">Continental Awakener Ladder</div>
            <button
              className="mini-btn"
              disabled={busy}
              onClick={async () => {
                setBusy(true);
                try {
                  const updated = await generateRankingUpdate({ apiKey: settings.apiKey, model: settings.model, world });
                  if (updated) setWorld((w) => ({ ...w, rankings: updated }));
                } catch (err) {
                  setErrorMsg(err.message);
                } finally {
                  setBusy(false);
                }
              }}
            >
              Recalculate
            </button>
          </div>
          {(world.rankings || []).map((r) => (
            <div key={`${r.rank}-${r.name}`} className="card">
              <div className="card-head">
                <strong>{r.rank === 0 ? "#0" : `#${r.rank}`} {r.name}</strong>
                <span className="badge">{r.tier}</span>
              </div>
              <div className="tiny-muted">{r.region} · Trend: {r.trend}</div>
              <p className="msg-text">{r.powerNote}</p>
            </div>
          ))}
        </div>
      )}

      {boardSubTab === "mortal" && (
        <>
          <div className="feed">
            {(world.mortalBoard || []).map((p) => (
              <div key={p.id} className="card">
                <div className="card-head">
                  <strong>{p.author}</strong>
                  <span className="badge">{p.tag}</span>
                </div>
                <p className="msg-text">{p.text}</p>
                <div className="tiny-muted">{p.time}</div>
              </div>
            ))}
          </div>
          <div className="observer-bar">
            <button className="mini-btn" disabled={busy} onClick={() => handlePostMortalBoard(true)}>
              {busy ? "..." : "Watch Next"}
            </button>
            <button
              className={`mini-btn ${liveWatch ? "active-pill" : ""}`}
              onClick={() => setLiveWatch((v) => !v)}
            >
              {liveWatch ? "● Live Watch" : "○ Live Watch"}
            </button>
          </div>
          <div className="composer">
            <input
              value={mortalInput}
              onChange={(e) => setMortalInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handlePostMortalBoard(false)}
              placeholder="Drop an anonymous rumor on The Switchboard..."
              disabled={busy}
            />
            <button className="primary-btn" onClick={() => handlePostMortalBoard(false)} disabled={busy}>
              Post
            </button>
          </div>
        </>
      )}

      {boardSubTab === "news" && (
        <div className="feed">
          <div className="row-gap space-between">
            <div className="section-title">Continental News Wire</div>
            <button
              className="mini-btn"
              disabled={busy}
              onClick={async () => {
                setBusy(true);
                try {
                  const dispatch = await generateGlobalNewsDispatch({ apiKey: settings.apiKey, model: settings.model, world });
                  if (dispatch) setWorld((w) => ({ ...w, globalNews: [dispatch, ...(w.globalNews || [])] }));
                } catch (err) {
                  setErrorMsg(err.message);
                } finally {
                  setBusy(false);
                }
              }}
            >
              Pull Dispatch
            </button>
          </div>
          {(world.globalNews || []).map((n) => (
            <div key={n.id} className="card">
              <div className="card-head"><strong>{n.headline}</strong></div>
              <div className="tiny-muted">{n.region} · {n.time}</div>
              <p className="msg-text">{n.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
