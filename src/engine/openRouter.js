export const DEFAULT_MODELS = [
  { id: 'deepseek/deepseek-v4.1-flash-1214', label: 'DeepSeek V4.1 Flash 1214 (Recommended)' },
  { id: 'anthropic/claude-opus-4.6', label: 'Claude Opus 4.6 (Heavy Narrative)' }
];

export async function testOpenRouterKey(apiKey) {
  if (!apiKey || !apiKey.trim()) {
    return { ok: false, status: 'No API Key' };
  }
  try {
    const res = await fetch('https://openrouter.ai/api/v1/auth/key', {
      method: 'GET',
      headers: { Authorization: `Bearer ${apiKey.trim()}` }
    });
    if (!res.ok) {
      return { ok: false, status: `Invalid Key (${res.status})` };
    }
    const data = await res.json();
    const label = data?.data?.label || 'Connected';
    return { ok: true, status: `Connected (${label})` };
  } catch (err) {
    return { ok: false, status: 'Network Error' };
  }
}

function buildStateBlock(world, char) {
  return `
=== WORLD STATE (GROUND TRUTH - DO NOT CONTRADICT) ===
World Clock: Day ${Math.floor(world.clock / 24) + 1}, Hour ${world.clock % 24}:00
Global Events: ${world.globalEvents.length ? world.globalEvents.join(' | ') : 'Ten days after the Great Crack in NYC. Infrastructure is dust. Mutants roam.'}

=== ACTIVE CHANNEL CHARACTER ===
Name: ${char.name}
Race: ${char.race} (${char.raceRule})
Class: ${char.className} (${char.classDesc})
Background: ${char.background}
Traits: ${char.traits.length ? char.traits.join(', ') : 'None'}
Location: ${char.location}
Status: ${char.status}
Inventory: ${char.inventory.length ? char.inventory.join(', ') : 'Empty'}
Spells/Skills: ${char.spells.length ? char.spells.join(', ') : 'None'}
Injuries: ${char.injuries.length ? char.injuries.join(', ') : 'None'}
Relationships: ${char.relationships.length ? char.relationships.join(', ') : 'None'}
`.trim();
}

function parseStateUpdate(rawText) {
  const match = rawText.match(/<STATE_UPDATE>([\s\S]*?)<\/STATE_UPDATE>/);
  const narrative = rawText.replace(/<STATE_UPDATE>[\s\S]*?<\/STATE_UPDATE>/g, '').trim();
  let updates = null;
  if (match) {
    try {
      updates = JSON.parse(match[1].trim());
    } catch {
      updates = null;
    }
  }
  return { narrative, updates };
}

async function callOpenRouter({ apiKey, model, messages }) {
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey.trim()}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'https://github.com/xNoOnex/SovereignVault',
      'X-Title': 'SovereignVault'
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: 0.85,
      max_tokens: 900
    })
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`OpenRouter ${res.status}: ${errText.slice(0, 140)}`);
  }

  const data = await res.json();
  return data.choices?.[0]?.message?.content || '';
}

export async function runChannelTurn({ apiKey, model, world, character, intervention }) {
  const systemPrompt = `You are the narrative engine for a gritty, post-apocalyptic Reverse Isekai sandbox set in ruined New York City.
The user is a Constellation watching ${character.name} through a live channel.
RULES:
1. NEVER use dice rolls, stats math, or gamey OOC menus. Resolve everything through grounded logic, race traits, class skills, gear, and injuries.
2. ${character.name} acts autonomously with their own survival instincts and personality.
3. Respect the WORLD STATE and INVENTORY strictly. Never invent items they don't own unless they scavenge them in-scene.
4. Write 2-4 crisp, immersive paragraphs.
5. At the very end of your response, ALWAYS append a valid JSON block wrapped in <STATE_UPDATE>...</STATE_UPDATE> with ONLY the fields that changed:
<STATE_UPDATE>
{
  "hoursElapsed": 1,
  "location": "New location if moved, else null",
  "addItems": [],
  "removeItems": [],
  "addSpells": [],
  "addInjuries": [],
  "removeInjuries": [],
  "addRelationships": [],
  "newGlobalEvent": null,
  "discoveredNpc": null
}
</STATE_UPDATE>
If they meet a notable new survivor or faction figure worth watching on another channel, set "discoveredNpc" to:
{"name": "Name", "race": "Race", "className": "Class", "background": "1-sentence summary", "location": "Current location"}`;

  const recentLogs = character.logs.slice(-8).map((entry) => ({
    role: entry.role === 'constellation' ? 'user' : 'assistant',
    content: entry.text
  }));

  const userDirective = intervention
    ? `[CONSTELLATION INTERVENTION]: ${intervention}\nPlay out how the world and ${character.name} react immediately.`
    : `[CONSTELLATION WATCHING SILENTLY]: Do not intervene. Advance the scene and show what ${character.name} decides to do next on their own.`;

  const messages = [
    { role: 'system', content: systemPrompt },
    { role: 'system', content: buildStateBlock(world, character) },
    ...recentLogs,
    { role: 'user', content: userDirective }
  ];

  const raw = await callOpenRouter({ apiKey, model, messages });
  return parseStateUpdate(raw);
}

export async function catchUpCharacter({ apiKey, model, world, character }) {
  const hoursBehind = Math.max(1, world.clock - (character.lastActiveClock || 0));
  const systemPrompt = `You are summarizing off-screen survival progress for ${character.name} in ruined post-apocalyptic New York.
${hoursBehind} hours have passed while the Constellation was watching other channels.
Write 1-2 tight paragraphs explaining what ${character.name} did off-screen and where they are now.
Append a <STATE_UPDATE>...</STATE_UPDATE> JSON block with any changed location, items, spells, or injuries (set hoursElapsed to 0).`;

  const messages = [
    { role: 'system', content: systemPrompt },
    { role: 'system', content: buildStateBlock(world, character) },
    { role: 'user', content: `Catch ${character.name} up across the past ${hoursBehind} hours.` }
  ];

  const raw = await callOpenRouter({ apiKey, model, messages });
  return parseStateUpdate(raw);
}
