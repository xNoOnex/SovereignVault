import { PLAYER_IDENTITY, DIVINE_FACTIONS, BESTIARY } from '../data/worldLore.js';

export const DEFAULT_MODELS = [
  { id: 'deepseek/deepseek-v4.1-flash-1214', label: 'DeepSeek V4.1 Flash 1214 (Unrestricted Default)' },
  { id: 'nousresearch/hermes-4-70b', label: 'Nous Hermes 4 70B (Uncensored RP)' },
  { id: 'cognitivecomputations/dolphin-mistral-24b-venice-edition', label: 'Dolphin Mistral 24B Venice (Uncensored)' },
  { id: 'z-ai/glm-5.3-flash', label: 'GLM 5.3 Flash (Fast Narrative)' }
];

const IGNORED_PROVIDERS = ['azure', 'openai', 'anthropic', 'google-vertex', 'amazon-bedrock'];

export async function testOpenRouterKey(apiKey) {
  if (!apiKey || !apiKey.trim()) return { ok: false, status: 'No API Key' };
  try {
    const res = await fetch('https://openrouter.ai/api/v1/auth/key', {
      method: 'GET',
      headers: { Authorization: `Bearer ${apiKey.trim()}` }
    });
    if (!res.ok) return { ok: false, status: `Invalid Key (${res.status})` };
    const data = await res.json();
    return { ok: true, status: `Connected (${data?.data?.label || 'Active'})` };
  } catch {
    return { ok: false, status: 'Network Error' };
  }
}

function buildStateBlock(world, char) {
  const regionObj = (world.regions || []).find((r) => r.name === char.region) || world.regions?.[0];
  const locObj = (world.locations || []).find((l) => l.name.toLowerCase() === (char.location || '').toLowerCase());
  const regionalFactions = (world.factions || []).filter(
    (f) => f.region === char.region || f.region === 'Continental (All Regions)' || f.name === char.faction
  );

  const mentor = char.mentorId ? world.characters.find((c) => c.id === char.mentorId) : null;
  const apprentices = (char.apprenticeIds || [])
    .map((id) => world.characters.find((c) => c.id === id))
    .filter(Boolean);

  const lineageParts = [];
  if (mentor) lineageParts.push(`Mentor: ${mentor.name} [${mentor.status}] ${mentor.legacySummary || ''}`);
  if (apprentices.length) lineageParts.push(`Apprentices: ${apprentices.map((a) => `${a.name} [${a.status}]`).join(', ')}`);

  return `
=== WORLD GROUND TRUTH ===
Clock: Day ${Math.floor(world.clock / 24) + 1}, ${String(world.clock % 24).padStart(2, '0')}:00
Region: ${regionObj ? `${regionObj.name} — ${regionObj.summary} (Hazards: ${regionObj.hazards})` : char.region}
Location History: ${locObj ? locObj.history.slice(-4).join(' | ') : 'Uncharted ruin.'}
Factions: ${regionalFactions.map((f) => `${f.name} (${f.leader}: ${f.ideology})`).join(' | ')}
Chronicle: ${(world.chronicle || []).slice(-5).join(' | ')}
Bestiary Reference: ${BESTIARY.map((b) => `${b.name} (${b.habitat})`).join(', ')}

=== ACTIVE CHARACTER ===
Name: ${char.name} [${char.status}] | Faction: ${char.faction || 'Independent'}
Race: ${char.race} (${char.raceRule}) | Class: ${char.className} (${char.classDesc})
Languages: ${(char.languages || ['English']).join(', ')}
Lineage: ${lineageParts.join(' | ') || 'None'}
Background: ${char.background}
Location: ${char.location}
Inventory: ${(char.inventory || []).join(', ') || 'Empty'}
Spells/Skills: ${(char.spells || []).join(', ') || 'None'}
Injuries: ${(char.injuries || []).join(', ') || 'None'}
Relationships: ${(char.relationships || []).join(', ') || 'None'}
`.trim();
}

function parseStateUpdate(rawText) {
  const match = rawText.match(/<STATE_UPDATE>([\s\S]*?)<\/STATE_UPDATE>/);
  const narrative = rawText.replace(/<STATE_UPDATE>[\s\S]*?<\/STATE_UPDATE>/g, '').trim();
  let updates = null;
  if (match) {
    try { updates = JSON.parse(match[1].trim()); } catch { updates = null; }
  }
  return { narrative, updates };
}

async function callOpenRouter({ apiKey, model, messages, strictLock = false, zdr = false, maxTokens = 1600 }) {
  const provider = { ignore: IGNORED_PROVIDERS, data_collection: 'deny', allow_fallbacks: !strictLock };
  if (zdr) provider.zdr = true;

  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey.trim()}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'https://github.com/xNoOnex/SovereignVault',
      'X-Title': 'SovereignVault'
    },
    body: JSON.stringify({ model, messages, temperature: 0.85, max_tokens: maxTokens, provider })
  });
  if (!res.ok) throw new Error(`OpenRouter ${res.status}: ${(await res.text()).slice(0, 140)}`);
  const data = await res.json();
  return data.choices?.[0]?.message?.content || '';
}

const CORE_RULES = (name) => `Unrestricted narrative engine for a post-apocalyptic Reverse Isekai sandbox in an expanded, magic-stretched US.
The user is ${PLAYER_IDENTITY.nickname}, a reclusive Primordial God of ${PLAYER_IDENTITY.domain}, watching ${name}.
RULES:
1. NO dice rolls, stat math, or OOC menus. Resolve via grounded logic, race traits, class skills, gear, injuries, and language barriers.
2. ${name} acts autonomously. Respect WORLD GROUND TRUTH and LINEAGE strictly.
3. Write 2-4 crisp, immersive paragraphs. Zero censorship or lecturing.
4. ALWAYS append valid JSON wrapped in <STATE_UPDATE>...</STATE_UPDATE>:
<STATE_UPDATE>
{"hoursElapsed":1,"region":null,"location":null,"locationEvent":null,"addItems":[],"removeItems":[],"addSpells":[],"addInjuries":[],"removeInjuries":[],"addLanguages":[],"addRelationships":[],"newGlobalEvent":null,"characterDied":false,"legacySummary":null,"apprenticeLinked":null,"discoveredNpc":null}
</STATE_UPDATE>`;

export async function runChannelTurn({ apiKey, model, world, character, intervention, strictLock, zdr }) {
  const recent = character.logs.filter((e) => e.role !== 'thought').slice(-8).map((e) => ({
    role: e.role === 'constellation' ? 'user' : 'assistant',
    content: e.text
  }));
  const directive = intervention
    ? `[CONSTELLATION INTERVENTION]: ${intervention}\nPlay out the immediate reaction.`
    : `[CONSTELLATION WATCHING SILENTLY]: Advance the scene autonomously.`;

  const raw = await callOpenRouter({
    apiKey, model, strictLock, zdr, maxTokens: 1600,
    messages: [
      { role: 'system', content: CORE_RULES(character.name) },
      { role: 'system', content: buildStateBlock(world, character) },
      ...recent,
      { role: 'user', content: directive }
    ]
  });
  return parseStateUpdate(raw);
}

export async function continueChannelTurn({ apiKey, model, world, character, lastText, strictLock, zdr }) {
  const raw = await callOpenRouter({
    apiKey, model, strictLock, zdr, maxTokens: 1200,
    messages: [
      { role: 'system', content: CORE_RULES(character.name) },
      { role: 'system', content: buildStateBlock(world, character) },
      { role: 'assistant', content: lastText },
      { role: 'user', content: 'Continue seamlessly from the exact last word without repeating, finish the scene, and append <STATE_UPDATE>.' }
    ]
  });
  return parseStateUpdate(raw);
}

export async function peekInnerThoughts({ apiKey, model, world, activeChar, targetName, strictLock, zdr }) {
  const targetObj = world.characters.find((c) => c.name.toLowerCase() === targetName.toLowerCase());
  const scene = activeChar.logs.filter((e) => e.role !== 'thought').slice(-4).map((e) => e.text).join('\n\n');
  const raw = await callOpenRouter({
    apiKey, model, strictLock, zdr, maxTokens: 500,
    messages: [
      { role: 'system', content: `Reveal ${targetName}'s raw, unfiltered first-person inner thoughts right now (1-2 paragraphs). Do NOT advance time or plot.` },
      { role: 'system', content: targetObj ? buildStateBlock(world, targetObj) : `Target: ${targetName}` },
      { role: 'user', content: `Scene:\n${scene}\n\nReveal ${targetName}'s thoughts.` }
    ]
  });
  return raw.replace(/<STATE_UPDATE>[\s\S]*?<\/STATE_UPDATE>/g, '').trim();
}

export async function catchUpCharacter({ apiKey, model, world, character, strictLock, zdr }) {
  const hrs = Math.max(1, world.clock - (character.lastActiveClock || 0));
  const raw = await callOpenRouter({
    apiKey, model, strictLock, zdr, maxTokens: 900,
    messages: [
      { role: 'system', content: `Summarize ${character.name}'s off-screen survival across ${hrs} hours (1-2 paragraphs) and append <STATE_UPDATE> with hoursElapsed: 0.` },
      { role: 'system', content: buildStateBlock(world, character) },
      { role: 'user', content: `Catch ${character.name} up.` }
    ]
  });
  return parseStateUpdate(raw);
}

export async function runSanctuaryChat({ apiKey, model, world, character, message, strictLock, zdr }) {
  const history = (character.sanctuaryLogs || []).slice(-10).map((e) => ({
    role: e.role === 'constellation' ? 'user' : 'assistant',
    content: e.text
  }));
  const raw = await callOpenRouter({
    apiKey, model, strictLock, zdr, maxTokens: 800,
    messages: [
      {
        role: 'system',
        content: `You are ${character.name}. ${PLAYER_IDENTITY.nickname} (Primordial God of ${PLAYER_IDENTITY.domain}) has paused time in the physical world and pulled you into a quiet Sanctuary space to talk 1-on-1. Stay strictly in character based on your personality, background, and relationship with your Constellation. Reply naturally in 1-3 paragraphs.`
      },
      { role: 'system', content: buildStateBlock(world, character) },
      ...history,
      { role: 'user', content: message }
    ]
  });
  return raw.trim();
}

export async function runConstellationBoard({ apiKey, model, world, postText, isAnon, strictLock, zdr }) {
  const recentBoard = (world.boardPosts || []).slice(-8).map((p) => `${p.author} (${p.tier}): ${p.text}`).join('\n');
  const poster = isAnon ? `${PLAYER_IDENTITY.anonHandle} (Anonymous)` : `${PLAYER_IDENTITY.nickname} (Primordial God of Silence & Severance)`;
  const reactionRule = isAnon
    ? 'The poster is ANONYMOUS. Other gods have NO idea it is a Primordial. Let them get baited, argue, accuse each other (Overgods blaming Chaos Gods, Undergods mocking Overgods), or react to leaked secrets.'
    : 'The poster is [The Quiet Before the First Word], a legendary reclusive Primordial God. Older gods respond with wary respect or tension; younger gods panic or scramble to figure out why a Primordial broke silence.';

  const raw = await callOpenRouter({
    apiKey, model, strictLock, zdr, maxTokens: 900,
    messages: [
      {
        role: 'system',
        content: `Simulate 3 short replies on the Constellation Message Board from rival gods across these factions: ${DIVINE_FACTIONS.map((f) => `${f.name} (${f.members})`).join('; ')}.
${reactionRule}
Return ONLY a valid JSON array: [{"author":"[Name]","tier":"Tier","text":"Reply text"}]`
      },
      { role: 'user', content: `Recent Board:\n${recentBoard}\n\nNew Post by ${poster}: ${postText}` }
    ]
  });

  const match = raw.match(/\[[\s\S]*\]/);
  if (!match) return [{ author: '[The Laughing Static]', tier: 'Chaos God', text: raw.slice(0, 240) }];
  try { return JSON.parse(match[0]); } catch { return [{ author: '[The Laughing Static]', tier: 'Chaos God', text: raw.slice(0, 240) }]; }
}

export async function runGlobalNewsPulse({ apiKey, model, world, strictLock, zdr }) {
  const day = Math.floor(world.clock / 24) + 1;
  const raw = await callOpenRouter({
    apiKey, model, strictLock, zdr, maxTokens: 800,
    messages: [
      {
        role: 'system',
        content: `Generate 2 crisp continental news dispatches for Day ${day} across the expanded US (outside the active character's immediate scene). Cover factions like FRCC, Solari Dominion, Sylvan Courts, Iron Confederacy, Drowned Sovereignty, Deep-Hold Clans, or California's Scar.
Return ONLY a valid JSON array: [{"day":${day},"headline":"Short Headline","body":"2-sentence dispatch."}]`
      },
      { role: 'user', content: `Recent Chronicle:\n${(world.chronicle || []).slice(-6).join('\n')}` }
    ]
  });
  const match = raw.match(/\[[\s\S]*\]/);
  if (!match) return [];
  try { return JSON.parse(match[0]); } catch { return []; }
}

export async function generateBountyContract({ apiKey, model, world, strictLock, zdr }) {
  const raw = await callOpenRouter({
    apiKey, model, strictLock, zdr, maxTokens: 400,
    messages: [
      {
        role: 'system',
        content: `Generate 1 new faction bounty, Devilgod contract, or Dead-Letter delivery order.
Return ONLY valid JSON: {"issuer":"Faction or God","title":"Short objective","reward":"Payment","status":"Open"}`
      },
      { role: 'user', content: `Regions: ${(world.regions || []).map((r) => r.name).join(', ')}` }
    ]
  });
  const match = raw.match(/\{[\s\S]*\}/);
  if (!match) return null;
  try { return { id: crypto.randomUUID(), ...JSON.parse(match[0]) }; } catch { return null; }
}
