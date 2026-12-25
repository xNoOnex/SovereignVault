const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";
const BLOCKED_PROVIDERS = ["OpenAI", "Anthropic", "Google", "Azure", "Bedrock"];

export const DEFAULT_MODEL = "deepseek/deepseek-chat-v3.1";

function safeParseJson(raw) {
  if (!raw || typeof raw !== "string") return null;
  const cleaned = raw
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start !== -1 && end > start) {
      try { return JSON.parse(cleaned.slice(start, end + 1)); } catch {}
    }
    const arrStart = cleaned.indexOf("[");
    const arrEnd = cleaned.lastIndexOf("]");
    if (arrStart !== -1 && arrEnd > arrStart) {
      try { return JSON.parse(cleaned.slice(arrStart, arrEnd + 1)); } catch {}
    }
    return null;
  }
}

export async function callOpenRouter({
  apiKey,
  model,
  messages,
  temperature = 0.85,
  maxTokens = 1100,
  expectJson = false
}) {
  if (!apiKey) throw new Error("Missing OpenRouter API key.");

  const body = {
    model: model || DEFAULT_MODEL,
    messages,
    temperature,
    max_tokens: maxTokens,
    provider: { ignore: BLOCKED_PROVIDERS, allow_fallbacks: true }
  };

  if (expectJson) {
    body.plugins = [{ id: "response-healing" }];
    body.response_format = { type: "json_object" };
  }

  const res = await fetch(OPENROUTER_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": "[https://sovereigntyisprivacy.com](https://sovereigntyisprivacy.com)",
      "X-Title": "SovereignVault"
    },
    body: JSON.stringify(body)
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`OpenRouter ${res.status}: ${errText.slice(0, 200)}`);
  }

  const data = await res.json();
  return (data?.choices?.[0]?.message?.content || "").trim();
}

export function getActiveCalendarEvents(world) {
  const day = world?.day || 1;
  return (world?.calendar || []).filter((ev) => {
    if (day < ev.startDay) return false;
    const offset = (day - ev.startDay) % ev.intervalDays;
    return offset >= 0 && offset < (ev.durationDays || 1);
  });
}

export function buildSelectiveContext(world, activeChar, recentText = "") {
  const haystack = [
    activeChar?.name || "",
    activeChar?.region || "",
    activeChar?.location || "",
    activeChar?.faction || "",
    recentText
  ]
    .join(" ")
    .toLowerCase();

  const matchedNpcs = (world.npcs || [])
    .filter((n) => {
      if (activeChar && n.id === activeChar.id) return true;
      const tokens = n.name.toLowerCase().split(/\s+/).filter((t) => t.length > 3);
      return tokens.some((t) => haystack.includes(t));
    })
    .slice(0, 6);

  const matchedGods = (world.gods || [])
    .filter((g) => {
      if (g.deceased) return false;
      const cleanName = g.name.replace(/[\[\]]/g, "").toLowerCase();
      if (haystack.includes(cleanName) || g.descentProgress >= 75) return true;
      const firstWord = cleanName.split(/[\s,]+/).find((w) => w.length > 4);
      return firstWord ? haystack.includes(firstWord) : false;
    })
    .slice(0, 5);

  const matchedFactions = (world.factions || [])
    .filter((f) => {
      const regMatch =
        activeChar?.region &&
        f.region?.toLowerCase().includes(activeChar.region.toLowerCase().split("(")[0].trim());
      const nameMatch = haystack.includes(f.name.toLowerCase().split("(")[0].trim());
      return regMatch || nameMatch;
    })
    .slice(0, 5);

  const regionalLaws = (world.kingdomLaws || []).filter((l) => {
    if (!activeChar?.region) return false;
    const key = activeChar.region.toLowerCase().split("(")[0].trim();
    return l.region.toLowerCase().includes(key) || haystack.includes(l.faction.toLowerCase());
  });

  const activeHazards = (world.activeHazards || []).filter((h) => {
    if (!h.region || h.region === "Global" || !activeChar?.region) return true;
    return h.region.toLowerCase().includes(activeChar.region.toLowerCase().split("(")[0].trim());
  });

  const activeEvents = getActiveCalendarEvents(world);

  const lines = [
    `WORLD CLOCK: Day ${world.day} · ${String(world.hour).padStart(2, "0")}:00`,
    `USER ENTITY: [The Quiet Before the First Word] (Eldest Primordial — Silence & Severance). Reclusive observer; strongest being in existence.`
  ];

  if (activeChar) {
    lines.push(
      `ACTIVE POV/CHARACTER: ${activeChar.name} (${activeChar.title || activeChar.species}) | Region: ${activeChar.region} | Location: ${activeChar.location}`
    );
  }
  if (activeEvents.length) {
    lines.push(
      `ACTIVE CONTINENTAL EVENTS:\n` +
        activeEvents.map((e) => `- ${e.name} (${e.location}): ${e.description}`).join("\n")
    );
  }
  if (activeHazards.length) {
    lines.push(
      `ACTIVE WORLD HAZARDS:\n` +
        activeHazards.map((h) => `- [${h.type}] ${h.name} (${h.region}): ${h.effect}`).join("\n")
    );
  }
  if (regionalLaws.length) {
    lines.push(
      `LOCAL LAWS IN EFFECT:\n` +
        regionalLaws.map((l) => `- ${l.faction}: ${l.rule}`).join("\n")
    );
  }
  if (matchedNpcs.length) {
    lines.push(
      `RELEVANT CHARACTERS:\n` +
        matchedNpcs
          .map((n) => {
            const hist = (n.history || []).slice(-3).join(" | ");
            const ops = Object.entries(n.opinions || {})
              .slice(0, 3)
              .map(([k, v]) => `${k}: ${v}`)
              .join("; ");
            return `- ${n.name} (${n.title}, ${n.species}): Abilities: ${(n.abilities || []).join(", ")}. Personality: ${n.personality}. History: ${hist}. Opinions: ${ops}`;
          })
          .join("\n")
    );
  }
  if (matchedFactions.length) {
    lines.push(
      `RELEVANT FACTIONS:\n` +
        matchedFactions
          .map((f) => {
            const hist = (f.history || []).slice(-2).join(" | ");
            return `- ${f.name} (Leader: ${f.leader}, Patron: ${f.patron}). History: ${hist}`;
          })
          .join("\n")
    );
  }
  if (matchedGods.length) {
    lines.push(
      `RELEVANT GODS:\n` +
        matchedGods
          .map((g) => `- ${g.name} (${g.tier}, ${g.domain}, Descent: ${g.descentProgress}%)`)
          .join("\n")
    );
  }

  return lines.join("\n\n");
}

export function extractStateUpdate(rawText) {
  const match = rawText.match(/<STATE_UPDATE>([\s\S]*?)<\/STATE_UPDATE>/i);
  if (!match) return { cleanText: rawText.trim(), stateUpdate: null };
  const cleanText = rawText.replace(match[0], "").trim();
  const stateUpdate = safeParseJson(match[1]);
  return { cleanText, stateUpdate };
}

export async function runChannelTurn({ apiKey, model, world, activeChar, history, userInput }) {
  const recentSnippet = history.slice(-6).map((m) => m.text).join(" ").concat(" ", userInput || "");
  const contextBlock = buildSelectiveContext(world, activeChar, recentSnippet);

  const systemPrompt = `You are the grounded, gritty, novel-length world-engine for SovereignVault (post-Crack North America).
Write an immersive, chapter-length third-person scene: 6 to 10 full, rich paragraphs.
Do NOT summarize or rush through events. Play out full dialogue exchanges, physical staging, body language, ambient environmental details, gear/magic mechanics, and bystander reactions. No meta-commentary.
Respect local laws, magic costs, and character abilities. Gideon Hale is overpowered against mortals/nobles via Zero-Bleed Spatial Fold and tactical omniscience, but remains mortal compared to the user ([The Quiet Before the First Word]).

${contextBlock}

At the very end of your response, append a valid JSON block wrapped in <STATE_UPDATE>...</STATE_UPDATE> with only fields that changed:
<STATE_UPDATE>
{
  "timeAdvanceHours": 1,
  "location": "optional new location",
  "region": "optional new region",
  "chronicleEntry": "optional 1-sentence world log if something major happened",
  "historyUpdates": [{"targetType": "npc|god|faction", "name": "Exact Name", "entry": "New historical fact"}],
  "opinionUpdates": [{"targetType": "npc|god|faction", "name": "Exact Name", "about": "Target Name", "opinion": "Updated view"}]
}
</STATE_UPDATE>`;

  const chatMsgs = [
    { role: "system", content: systemPrompt },
    ...history.slice(-10).map((m) => ({
      role: m.role === "user" ? "user" : "assistant",
      content: m.text
    })),
    { role: "user", content: userInput }
  ];

  const raw = await callOpenRouter({ apiKey, model, messages: chatMsgs, temperature: 0.85, maxTokens: 4096 });
  return extractStateUpdate(raw);
}

export async function generateObserveScene({ apiKey, model, world, activeChar, history }) {
  const recentSnippet = history.slice(-5).map((m) => m.text).join(" ");
  const contextBlock = buildSelectiveContext(world, activeChar, recentSnippet);

  const systemPrompt = `You are the grounded, novel-length world-engine for SovereignVault.
The Primordial ([The Quiet Before the First Word]) is silently observing ${activeChar.name} at Day ${world.day} · ${String(world.hour).padStart(2, "0")}:00 without advancing the clock.
Write 6 to 10 full, deeply detailed third-person paragraphs showing everything happening right now in and around ${activeChar.location}:
- What ${activeChar.name} is physically doing, thinking, or noticing in this exact moment.
- Nearby locals, faction personnel, or travelers—including overheard conversations, unspoken tension, and small slice-of-life details.
- Any lingering fallout from what just happened in the area, plus subtle signs of mana bleed, regional politics, or divine pressure.
Do NOT summarize, do NOT jump time forward, and do NOT force a random combat ambush. Let the world breathe.

${contextBlock}

At the very end, append a valid JSON block wrapped in <STATE_UPDATE>...</STATE_UPDATE> with timeAdvanceHours set to 0:
<STATE_UPDATE>
{
  "timeAdvanceHours": 0
}
</STATE_UPDATE>`;

  const raw = await callOpenRouter({
    apiKey,
    model,
    messages: [
      { role: "system", content: systemPrompt },
      ...history.slice(-6).map((m) => ({
        role: m.role === "user" ? "user" : "assistant",
        content: m.text
      })),
      { role: "user", content: `Observe ${activeChar.name} and everything unfolding around ${activeChar.location} right now.` }
    ],
    temperature: 0.85,
    maxTokens: 4096
  });

  return extractStateUpdate(raw);
}

export async function generateElapsedCatchUp({ apiKey, model, world, activeChar, history, elapsedHours }) {
  const recentSnippet = history.slice(-4).map((m) => m.text).join(" ");
  const contextBlock = buildSelectiveContext(world, activeChar, recentSnippet);

  const systemPrompt = `You are the grounded, gritty, novel-length world-engine for SovereignVault.
${elapsedHours} in-game hours have passed since the Primordial last looked in on ${activeChar.name}.
Write 6 to 10 full, immersive third-person paragraphs playing out what ${activeChar.name} went through during those ${elapsedHours} hours—complete with concrete scenes, dialogue, deliveries, travel, skirmishes, or regional fallout—bringing them right up to Day ${world.day} · ${String(world.hour).padStart(2, "0")}:00.
Do NOT write a dry summary. Write it like a full book chapter. No meta-commentary.

${contextBlock}

At the very end, append a valid JSON block wrapped in <STATE_UPDATE>...</STATE_UPDATE>:
<STATE_UPDATE>
{
  "timeAdvanceHours": 0,
  "location": "current location after elapsed time",
  "region": "current region after elapsed time",
  "chronicleEntry": "optional 1-sentence world log if something major happened",
  "historyUpdates": [{"targetType": "npc|god|faction", "name": "Exact Name", "entry": "New historical fact"}]
}
</STATE_UPDATE>`;

  const raw = await callOpenRouter({
    apiKey,
    model,
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: `Advance ${elapsedHours} hours and play out in full chapter detail what happened to ${activeChar.name}.` }
    ],
    temperature: 0.85,
    maxTokens: 4096
  });

  return extractStateUpdate(raw);
}

export async function runSanctuaryChat({ apiKey, model, world, guestChar, history, userInput }) {
  const contextBlock = buildSelectiveContext(world, guestChar, userInput);
  const systemPrompt = `You are roleplaying ${guestChar.name} inside [The Quiet Before the First Word]'s Sanctuary: "The Still Room".
STRICT SANCTUARY RULES:
- The Still Room is a monochrome expanse outside time where dust hangs frozen and sound exists only because the Primordial permits it.
- ${guestChar.name} CANNOT leave The Still Room, CANNOT narrate physical-world fights, and CANNOT advance the outside world clock.
- Stay strictly in character. Write rich, detailed responses with body language and internal weight.

${contextBlock}`;

  const chatMsgs = [
    { role: "system", content: systemPrompt },
    ...history.slice(-12).map((m) => ({
      role: m.role === "user" ? "user" : "assistant",
      content: m.text
    })),
    { role: "user", content: userInput }
  ];

  return callOpenRouter({ apiKey, model, messages: chatMsgs, temperature: 0.8, maxTokens: 1600 });
}

export async function summarizeSanctuaryVisit({ apiKey, model, guestChar, history }) {
  const transcript = history
    .slice(-10)
    .map((m) => `${m.role === "user" ? "Primordial" : guestChar.name}: ${m.text}`)
    .join("\n");
  const prompt = `Summarize this private Sanctuary conversation between [The Quiet Before the First Word] and ${guestChar.name} in 1–2 crisp sentences for the main world memory log.\n\n${transcript}`;
  return callOpenRouter({ apiKey, model, messages: [{ role: "user", content: prompt }], temperature: 0.4, maxTokens: 160 });
}

export async function runBoardReplies({ apiKey, model, world, recentPosts, userPost, asAnonymous }) {
  const authorLabel = asAnonymous ? "Anonymous" : "[The Quiet Before the First Word]";
  const godList = (world.gods || [])
    .filter((g) => !g.isPlayer && !g.deceased)
    .map((g) => `${g.name} (${g.tier} · ${g.domain} · Descent ${g.descentProgress}%): ${g.backstory}`)
    .join("\n");
  const thread = recentPosts.slice(-8).map((p) => `${p.author} (${p.tier}): ${p.text}`).join("\n");

  const prompt = `Simulate the Constellation Board—a divine forum where living gods argue and react.
Available Gods:\n${godList}\n\nRecent Thread:\n${thread}\n\nNew Post by ${authorLabel}:\n"${userPost}"
Generate 2 to 3 distinct, in-character god replies. Return ONLY valid JSON:
{ "replies": [{ "author": "[Exact God Name]", "tier": "God Tier", "text": "2-4 punchy sentences" }] }`;

  const raw = await callOpenRouter({ apiKey, model, messages: [{ role: "user", content: prompt }], temperature: 0.9, maxTokens: 900, expectJson: true });
  const parsed = safeParseJson(raw);
  const list = Array.isArray(parsed) ? parsed : parsed?.replies || parsed?.posts || [];
  return list
    .map((item) => {
      const text = (item?.text || item?.message || item?.content || item?.reply || "").trim();
      const author = (item?.author || item?.god || item?.name || "").trim();
      const matched = (world.gods || []).find((g) => g.name.toLowerCase() === author.toLowerCase());
      return { author: matched ? matched.name : author, tier: matched ? matched.tier : item?.tier || "God", text };
    })
    .filter((item) => item.author && item.text.length > 0);
}

export async function generateAmbientGodBoardPost({ apiKey, model, world }) {
  const godList = (world.gods || [])
    .filter((g) => !g.isPlayer && !g.deceased)
    .map((g) => `${g.name} (${g.tier}, ${g.domain}, Descent ${g.descentProgress}%)`)
    .join("\n");
  const recentThread = (world.boardPosts || [])
    .slice(-8)
    .map((p) => `${p.author} (${p.tier}): ${p.text}`)
    .join("\n");

  const prompt = `Continue the live argument on the Constellation Board on Day ${world.day} · ${String(world.hour).padStart(2, "0")}:00.
Living Gods:\n${godList}\n
Recent Board Thread:\n${recentThread || "(Thread just opened)"}\n
Recent Chronicle: ${(world.chronicle || []).slice(-3).join(" | ")}.
Active Hazards: ${(world.activeHazards || []).map((h) => h.name).join(", ") || "None"}.

Generate 2 to 3 back-and-forth replies where gods directly quote, mock, threaten, or scheme against what was just posted above—or bring up fresh Chronicle fallout.
Return ONLY valid JSON:
{ "posts": [{ "author": "[Exact God Name]", "tier": "God Tier", "text": "2-3 punchy sentences" }] }`;

  const raw = await callOpenRouter({ apiKey, model, messages: [{ role: "user", content: prompt }], temperature: 0.9, maxTokens: 800, expectJson: true });
  const parsed = safeParseJson(raw);
  const timeStr = `Day ${world.day} · ${String(world.hour).padStart(2, "0")}:00`;
  return (parsed?.posts || [])
    .map((item, idx) => {
      const text = (item?.text || item?.message || "").trim();
      const author = (item?.author || "").trim();
      const matched = (world.gods || []).find((g) => g.name.toLowerCase() === author.toLowerCase());
      return { id: `cba-${Date.now()}-${idx}`, author: matched ? matched.name : author, tier: matched ? matched.tier : item?.tier || "God", text, time: timeStr };
    })
    .filter((p) => p.author && p.text.length > 0);
}

export async function runGodDm({ apiKey, model, world, god, dmHistory, userMessage }) {
  const systemPrompt = `You are ${god.name} (${god.tier}, Domain: ${god.domain}, Realm: ${god.realm}).
Backstory: ${god.backstory}
History: ${(god.history || []).join(" | ")}
Descent Status: ${god.descentStance} (${god.descentProgress}%)
You are in a private 1-on-1 DM with [The Quiet Before the First Word], the eldest Primordial. Reply in character (2–4 crisp paragraphs).`;

  const messages = [
    { role: "system", content: systemPrompt },
    ...(dmHistory || []).slice(-10).map((m) => ({ role: m.sender === "You" ? "user" : "assistant", content: m.text })),
    { role: "user", content: userMessage }
  ];
  return callOpenRouter({ apiKey, model, messages, temperature: 0.85, maxTokens: 900 });
}

export async function generateIncomingGodDm({ apiKey, model, world, god, reason = "" }) {
  const prompt = `Write a short, unprompted private DM (2–4 sentences) from ${god.name} (${god.tier}, ${god.domain}, Descent ${god.descentProgress}%) to [The Quiet Before the First Word].
Day ${world.day}. ${reason ? `Trigger: ${reason}.` : ""} Recent Chronicle: ${(world.chronicle || []).slice(-1)[0] || "Quiet"}.
Backstory: ${god.backstory}. Output only the message text.`;
  return callOpenRouter({ apiKey, model, messages: [{ role: "user", content: prompt }], temperature: 0.9, maxTokens: 350 });
}

export async function peekGodThoughts({ apiKey, model, world, god }) {
  const prompt = `Reveal the unfiltered, private inner thoughts of ${god.name} (${god.tier}, ${god.domain}, Descent ${god.descentProgress}%) on Day ${world.day}.
Backstory: ${god.backstory}
Recent Chronicle: ${(world.chronicle || []).slice(-3).join(" | ")}
Write 2–3 raw internal paragraphs showing what they hide from other gods or their anxiety about [The Quiet Before the First Word] and Gideon Hale.`;
  return callOpenRouter({ apiKey, model, messages: [{ role: "user", content: prompt }], temperature: 0.85, maxTokens: 600 });
}

export async function generateGlobalNewsDispatch({ apiKey, model, world }) {
  const activeEvents = getActiveCalendarEvents(world).map((e) => e.name).join(", ");
  const prompt = `Generate 1 fresh continental news dispatch for SovereignVault on Day ${world.day} · ${String(world.hour).padStart(2, "0")}:00.
Active Events: ${activeEvents || "None"}. Active Hazards: ${(world.activeHazards || []).map((h) => h.name).join(", ") || "None"}.
Recent Chronicle: ${(world.chronicle || []).slice(-3).join(" | ")}.
Return ONLY valid JSON: { "headline": "ALL CAPS HEADLINE", "region": "Region Name", "body": "3-4 concrete sentences." }`;

  const raw = await callOpenRouter({ apiKey, model, messages: [{ role: "user", content: prompt }], temperature: 0.85, maxTokens: 350, expectJson: true });
  const parsed = safeParseJson(raw);
  if (!parsed?.headline || !parsed?.body) return null;
  return {
    id: `news-${Date.now()}`,
    headline: parsed.headline,
    region: parsed.region || "Continental",
    body: parsed.body,
    time: `Day ${world.day} · ${String(world.hour).padStart(2, "0")}:00`
  };
}

export async function generateRankingUpdate({ apiKey, model, world }) {
  const current = (world.rankings || []).map((r) => `#${r.rank} ${r.name} (${r.tier}, ${r.region})`).join("\n");
  const prompt = `Update the Continental Awakener Ladder on Day ${world.day}. Keep Gideon Hale (#02) locked at rank 0 ("UNRANKED / ANOMALY"). Slightly shift 1–2 mortals/nobles based on: ${(world.chronicle || []).slice(-3).join(" | ")}.
Current Ladder:\n${current}
Return ONLY valid JSON:
{ "rankings": [{ "rank": 0, "name": "Gideon Hale (#02)", "tier": "UNRANKED / ANOMALY", "region": "Station Zero (Roaming)", "powerNote": "...", "trend": "—" }] }`;

  const raw = await callOpenRouter({ apiKey, model, messages: [{ role: "user", content: prompt }], temperature: 0.7, maxTokens: 1000, expectJson: true });
  const parsed = safeParseJson(raw);
  return Array.isArray(parsed?.rankings) && parsed.rankings.length >= 5 ? parsed.rankings : null;
}

export async function generateMortalBoardChatter({ apiKey, model, world, userPost = "" }) {
  const recentThread = (world.mortalBoard || [])
    .slice(0, 6)
    .map((p) => `${p.author} [${p.tag}]: ${p.text}`)
    .join("\n");

  const prompt = `Continue the live discussion on The Switchboard (mortal hunter/student/smuggler forum) on Day ${world.day}.
Recent Switchboard Posts:\n${recentThread || "(Board just opened)"}\n
${userPost ? `Directly react to this new anonymous post: "${userPost}"` : `Have users reply directly to the posts above, argue over rumors, trade prices, academy tests, or sightings of Gideon Hale.`}
Recent Chronicle: ${(world.chronicle || []).slice(-2).join(" | ")}.
Return ONLY valid JSON:
{ "posts": [{ "author": "Handle (Region)", "tag": "Rankings|Rumor|Academy|Trade", "text": "2-3 grounded sentences" }] }`;

  const raw = await callOpenRouter({ apiKey, model, messages: [{ role: "user", content: prompt }], temperature: 0.9, maxTokens: 650, expectJson: true });
  const parsed = safeParseJson(raw);
  return (parsed?.posts || [])
    .map((p, idx) => ({
      id: `mb-${Date.now()}-${idx}`,
      author: (p?.author || "Drifter").trim(),
      tag: (p?.tag || "Rumor").trim(),
      text: (p?.text || p?.message || "").trim(),
      time: `Day ${world.day} · ${String(world.hour).padStart(2, "0")}:00`
    }))
    .filter((p) => p.text.length > 0);
}

export async function generateBountyUpdate({ apiKey, model, world }) {
  const prompt = `Generate 1 new post-Crack continental bounty on Day ${world.day} based on recent events: ${(world.chronicle || []).slice(-2).join(" | ")}.
Return ONLY valid JSON:
{ "target": "Name or Monster (Faction/Region)", "issuer": "Faction or Council", "reward": "Concrete payout (Mana Cores, fuel, gear)", "status": "Active" }`;

  const raw = await callOpenRouter({ apiKey, model, messages: [{ role: "user", content: prompt }], temperature: 0.85, maxTokens: 250, expectJson: true });
  const parsed = safeParseJson(raw);
  if (!parsed?.target || !parsed?.reward) return null;
  return {
    id: `b-${Date.now()}`,
    target: parsed.target,
    issuer: parsed.issuer || "Station Zero Switchboard",
    reward: parsed.reward,
    status: "Active"
  };
}

export async function generateCosmicShift({ apiKey, model, world }) {
  const livingNonPrimordials = (world.gods || [])
    .filter((g) => !g.isPlayer && !g.deceased && g.tier !== "Primordial God")
    .map((g) => `${g.name} (${g.tier}, ${g.domain})`)
    .join(", ");

  const prompt = `Decide if a major cosmic shift occurs in the Pantheon on Day ${world.day}.
Living Non-Primordial Gods: ${livingNonPrimordials}.
Recent Chronicle: ${(world.chronicle || []).slice(-3).join(" | ")}.

Choose ONE outcome:
- "birth": A new Undergod, Transcendent, or Chaos God forms from mortal survival, war, or disaster.
- "death": One living non-Primordial god is slain or dissolves.
- "transfer": One living non-Primordial god willingly passes their domain/power to another god, OR is forcibly usurped by another god.

Return ONLY valid JSON matching the chosen type:
For birth:
{ "type": "birth", "headline": "ALL CAPS HEADLINE", "summary": "1-2 sentences", "newGod": { "name": "[Name]", "tier": "Undergod|Transcendent|Chaos God", "domain": "Domain", "realm": "The Under-Weave", "descentStance": "Semi-Manifested", "descentProgress": 40, "sanctuary": { "name": "Sanctuary Name", "description": "1 sentence" }, "backstory": "2 sentences", "skills": ["Skill 1", "Skill 2"] } }
For death:
{ "type": "death", "headline": "ALL CAPS HEADLINE", "summary": "1-2 sentences", "deadGodName": "[Exact Existing God Name]", "cause": "1 sentence cause of death" }
For transfer:
{ "type": "transfer", "headline": "ALL CAPS HEADLINE", "summary": "1-2 sentences", "fromGodName": "[Exact Existing God Name]", "toGodName": "[Exact Existing God Name]", "willing": true, "gainedDomain": "Short domain name", "fromDies": false }`;

  const raw = await callOpenRouter({ apiKey, model, messages: [{ role: "user", content: prompt }], temperature: 0.9, maxTokens: 550, expectJson: true });
  return safeParseJson(raw);
}
