const CREATURE_THREAT_SCALE = {
  bear: 2.65,
  griffin: 2.25,
  eagle: 1.95,
  lion: 1.78,
  guard: 1.45,
  drake: 1.52,
  bat: 0.92,
  bird: 0.82,
  fish: 0.62,
  fly: 0.42
};
​
let creatureAnimId = null;
let creatureEntities = [];
let creatureLastTs = 0;
let creaturesPaused = false;
let fleeAllCreatures = false;
​
function clearCreatureSplats() {
  const layer = document.getElementById('creature-splat-layer');
  if (layer) layer.innerHTML = '';
}
​
function setCreaturesPaused(paused) {
  creaturesPaused = paused;
  const layer = document.getElementById('creatures-layer');
  if (layer) layer.classList.toggle('creatures-paused', paused);
}
​
function createCreatureSvg(kind, idx, opts = {}) {
  if (kind === 'bear') {
    const menacing = !!opts.menacing;
    return `
      <svg class="${menacing ? 'bear-menace-pose' : ''}" width="156" height="122" viewBox="0 0 156 122">
        <ellipse class="bear-frost-aura" cx="78" cy="66" rx="60" ry="40" fill="#7DD3FC" opacity="0.24"/>
        <ellipse cx="78" cy="112" rx="56" ry="9" fill="#000" opacity="0.72"/>
        <g class="svg-leg-a">
          <rect x="30" y="66" width="24" height="40" rx="9" fill="#DCEBF5" stroke="#64748B" stroke-width="2"/>
          <path d="M32,102 L26,109 M40,103 L38,110 M48,102 L52,109" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>
        </g>
        <g class="svg-leg-b">
          <rect x="94" y="66" width="24" height="40" rx="9" fill="#E8F4FC" stroke="#64748B" stroke-width="2"/>
          <path d="M96,102 L90,109 M104,103 L102,110 M112,102 L116,109" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>
        </g>
        <path d="M24,80 Q28,34 76,36 Q118,38 126,70 L120,88 L28,88 Z" fill="#F1F8FC" stroke="#7E9CB0" stroke-width="2"/>
        <ellipse cx="96" cy="48" rx="28" ry="19" fill="#E2EFF7"/>
        <circle cx="124" cy="56" r="19" fill="#F8FCFF" stroke="#7E9CB0" stroke-width="2"/>
        <circle cx="115" cy="38" r="6.5" fill="#DCEBF5" stroke="#7E9CB0" stroke-width="1.5"/>
        <circle cx="133" cy="40" r="6.5" fill="#DCEBF5" stroke="#7E9CB0" stroke-width="1.5"/>
        <path d="M122,50 L136,54" stroke="#0F172A" stroke-width="3" stroke-linecap="round"/>
        <circle cx="131" cy="52" r="${menacing ? '4.5' : '3.2'}" fill="${menacing ? '#FF2A2A' : '#38BDF8'}"/>
        <ellipse cx="143" cy="60" rx="5.5" ry="3.8" fill="#0F172A"/>
      </svg>`;
  }
  if (kind === 'eagle') {
    return `
      <svg class="eagle-flash-aura" width="152" height="102" viewBox="0 0 152 102">
        <path class="svg-wing-l" d="M74,48 Q34,4 6,24 Q34,44 64,58 Z" fill="#3B2314" stroke="#FDE68A" stroke-width="1.8"/>
        <path class="svg-wing-r" d="M78,48 Q118,4 146,24 Q118,44 88,58 Z" fill="#3B2314" stroke="#FDE68A" stroke-width="1.8"/>
        <ellipse cx="76" cy="56" rx="20" ry="12" fill="#4A2E1B"/>
        <circle cx="94" cy="46" r="10.5" fill="#FFFFFF"/>
        <polygon points="104,43 120,50 104,56" fill="#F59E0B"/>
        <path d="M68,66 L62,78 M82,66 L88,78" stroke="#FBBF24" stroke-width="3" stroke-linecap="round"/>
        <circle cx="97" cy="44" r="2.4" fill="#DC2626"/>
      </svg>`;
  }
  if (kind === 'griffin') {
    return `
      <svg class="griffin-aura" width="194" height="128" viewBox="0 0 194 128">
        <g class="griffin-serpent-tail">
          <path d="M62,74 C40,76 28,96 14,84 C4,75 14,56 6,46" fill="none" stroke="#14532D" stroke-width="10" stroke-linecap="round"/>
          <path d="M62,74 C40,76 28,96 14,84 C4,75 14,56 6,46" fill="none" stroke="#22C55E" stroke-width="5.5" stroke-linecap="round" stroke-dasharray="9 5"/>
          <path d="M6,46 L0,38 M6,46 L11,37" stroke="#EF4444" stroke-width="2" stroke-linecap="round"/>
          <circle cx="7" cy="47" r="4.5" fill="#16A34A" stroke="#FDE68A" stroke-width="1"/>
        </g>
        <g class="svg-wing-l">
          <path d="M98,56 Q62,4 22,22 Q48,46 86,66 Z" fill="#CBD5E1" stroke="#334155" stroke-width="2"/>
          <path d="M84,56 L42,26 M90,60 L54,38 M94,63 L66,48" stroke="#475569" stroke-width="1.5" opacity="0.7"/>
        </g>
        <g class="svg-wing-r">
          <path d="M110,54 Q146,2 178,24 Q152,48 122,64 Z" fill="#F8FAFC" stroke="#92400E" stroke-width="2"/>
          <path d="M122,54 L162,26 M118,59 L150,39 M114,62 L138,49" stroke="#B45309" stroke-width="1.5" opacity="0.65"/>
        </g>
        <path d="M58,76 Q66,48 112,50 Q142,52 150,74 L138,90 L66,90 Z" fill="#B46928" stroke="#451A03" stroke-width="2.2"/>
        <path d="M78,86 Q68,104 54,108 L64,114 L86,92 Z" fill="#92400E"/>
        <g class="svg-leg-a">
          <path d="M126,80 L136,106 L148,104 L138,78 Z" fill="#C97B35" stroke="#451A03" stroke-width="1.8"/>
          <path d="M144,104 L154,111 M140,106 L147,114" stroke="#FEF08A" stroke-width="2.6" stroke-linecap="round"/>
        </g>
        <g class="svg-leg-b">
          <path d="M112,82 L120,108 L131,106 L124,80 Z" fill="#A1581E" stroke="#451A03" stroke-width="1.8"/>
          <path d="M128,106 L137,113" stroke="#FEF08A" stroke-width="2.4" stroke-linecap="round"/>
        </g>
        <g class="griffin-lion-head">
          <circle cx="144" cy="58" r="24" fill="#6B2D0C" stroke="#FDE68A" stroke-width="1.4"/>
          <circle cx="148" cy="59" r="19" fill="#8C3D12"/>
          <polygon points="134,38 128,24 142,34" fill="#D98A3C" stroke="#451A03" stroke-width="1.5"/>
          <polygon points="154,38 162,24 162,38" fill="#D98A3C" stroke="#451A03" stroke-width="1.5"/>
          <path d="M146,48 Q166,46 178,56 L176,68 Q162,72 148,68 Z" fill="#E09446" stroke="#451A03" stroke-width="1.8"/>
          <path d="M162,67 L165,75 L169,68 M171,66 L174,73 L177,65" fill="#FFFBEB"/>
          <path d="M150,49 L164,53" stroke="#2A0E03" stroke-width="3.2" stroke-linecap="round"/>
          <circle cx="159" cy="52" r="3.4" fill="#FF3B30"/>
          <ellipse cx="177" cy="57" rx="4.2" ry="3" fill="#1C0A04"/>
          <path d="M168,60 L187,58 M168,63 L186,65" stroke="#FEF3C7" stroke-width="1.2" opacity="0.8"/>
        </g>
      </svg>`;
  }
  if (kind === 'guard') {
    return `
      <svg width="88" height="92" viewBox="0 0 88 92">
        <ellipse cx="44" cy="84" rx="22" ry="5" fill="#000" opacity="0.55"/>
        <g class="svg-leg-a"><rect x="33" y="54" width="8" height="24" rx="3" fill="#3B2F23"/></g>
        <g class="svg-leg-b"><rect x="47" y="54" width="8" height="24" rx="3" fill="#4A3B2C"/></g>
        <rect x="29" y="34" width="30" height="24" rx="6" fill="#6E4726" stroke="#E8C574" stroke-width="1.5"/>
        <circle cx="44" cy="24" r="10" fill="#8C5F34"/>
        <line x1="64" y1="14" x2="64" y2="82" stroke="#E8C574" stroke-width="3"/>
      </svg>`;
  }
  if (kind === 'lion') {
    return `
      <svg width="116" height="84" viewBox="0 0 116 84">
        <ellipse cx="58" cy="76" rx="38" ry="6" fill="#000" opacity="0.5"/>
        <g class="svg-leg-a"><rect x="28" y="48" width="11" height="24" rx="4.5" fill="#B87333"/></g>
        <g class="svg-leg-b"><rect x="72" y="48" width="11" height="24" rx="4.5" fill="#C9823E"/></g>
        <ellipse cx="56" cy="46" rx="30" ry="16" fill="#D48B44"/>
        <circle cx="86" cy="38" r="15.5" fill="#6B330C"/>
        <circle cx="89" cy="39" r="10.5" fill="#E09B52"/>
        <circle cx="94" cy="36" r="2.5" fill="#EF4444"/>
      </svg>`;
  }
  if (kind === 'fish') {
    const hue = ['#38BDF8', '#FB7185', '#34D399', '#FBBF24'][idx % 4];
    return `
      <svg width="64" height="36" viewBox="0 0 78 44">
        <path class="svg-wave" d="M18,22 L2,10 L6,22 L2,34 Z" fill="${hue}"/>
        <ellipse cx="42" cy="22" rx="24" ry="12" fill="${hue}"/>
        <circle cx="56" cy="19" r="2.5" fill="#0F172A"/>
      </svg>`;
  }
  if (kind === 'bat') {
    return `
      <svg width="74" height="44" viewBox="0 0 78 48">
        <path class="svg-wing-l" d="M38,24 Q18,8 4,24 Q18,30 34,28 Z" fill="#3B1628"/>
        <path class="svg-wing-r" d="M40,24 Q60,8 74,24 Q60,30 44,28 Z" fill="#3B1628"/>
        <circle cx="39" cy="25" r="7" fill="#1E0B14"/>
      </svg>`;
  }
  if (kind === 'drake') {
    return `
      <svg width="104" height="62" viewBox="0 0 96 58">
        <path class="svg-wing-l" d="M46,28 Q20,6 4,24 Q22,34 42,32 Z" fill="#EA580C"/>
        <path class="svg-wing-r" d="M50,28 Q76,6 92,24 Q74,34 54,32 Z" fill="#EA580C"/>
        <ellipse cx="48" cy="30" rx="18" ry="8" fill="#F97316"/>
      </svg>`;
  }
  if (kind === 'fly') {
    return `
      <svg width="38" height="28" viewBox="0 0 44 32">
        <ellipse class="svg-wing-l" cx="15" cy="10" rx="9" ry="5" fill="#E2E8F0" opacity="0.72"/>
        <ellipse class="svg-wing-r" cx="29" cy="10" rx="9" ry="5" fill="#E2E8F0" opacity="0.72"/>
        <ellipse cx="22" cy="18" rx="9" ry="6" fill="#1F2937"/>
      </svg>`;
  }
  return `
    <svg width="64" height="40" viewBox="0 0 72 44">
      <path class="svg-wing-l" d="M34,22 Q16,8 4,20 Q18,26 32,25 Z" fill="#F8FAFC"/>
      <path class="svg-wing-r" d="M38,22 Q56,8 68,20 Q54,26 40,25 Z" fill="#F8FAFC"/>
      <ellipse cx="36" cy="23" rx="11" ry="6" fill="#E2E8F0"/>
    </svg>`;
}
​
function spawnCreatureEscapeSplats() {
  const layer = document.getElementById('creature-splat-layer');
  const cLayer = document.getElementById('creatures-layer');
  if (!layer || !creatureEntities.length) return;
  layer.innerHTML = '';
​
  const w = cLayer ? cLayer.clientWidth || 960 : 960;
  const h = cLayer ? cLayer.clientHeight || 420 : 420;
  const toned = splatIntensity === 'toned';
  let maxWeight = 0;
​
  creatureEntities.slice(0, 8).forEach((e, idx) => {
    const kind = e.kind || 'bird';
    const cx = Math.max(80, Math.min(w - 80, e.x + 48));
    const cy = Math.max(70, Math.min(h - 54, e.y + 34));
​
    let tier = 'medium';
    if (kind === 'fly') tier = 'tiny';
    else if (kind === 'fish') tier = 'aquatic';
    else if (kind === 'bear' || kind === 'griffin' || kind === 'lion') tier = 'large';
​
    const palette = {
      tiny:    { main: '#2B2523', accent: '#524944', ring: 'rgba(148,163,184,0.45)', size: 42, weight: 0.5 },
      aquatic: { main: '#147A8A', accent: '#BAE6FD', ring: 'rgba(56,189,248,0.62)',  size: 72, weight: 1.0 },
      medium:  { main: kind === 'eagle' ? '#6B4E35' : '#475569', accent: '#FDE68A', ring: 'rgba(248,250,252,0.52)', size: 88, weight: 1.4 },
      large:   kind === 'bear'
        ? { main: '#64748B', accent: '#E0F2FE', ring: 'rgba(186,230,253,0.75)', size: 142, weight: 2.6 }
        : kind === 'griffin'
          ? { main: '#7C2D12', accent: '#FACC15', ring: 'rgba(250,204,21,0.75)',  size: 146, weight: 2.8 }
          : { main: '#78350F', accent: '#F59E0B', ring: 'rgba(251,191,36,0.68)',  size: 126, weight: 2.2 }
    }[tier];
​
    maxWeight = Math.max(maxWeight, palette.weight);
​
    const ring = document.createElement('div');
    ring.className = 'creature-impact-ring';
    ring.style.left = `${cx}px`;
    ring.style.top = `${cy}px`;
    ring.style.width = `${palette.size * 0.9}px`;
    ring.style.height = `${palette.size * 0.55}px`;
    ring.style.setProperty('--ring-color', palette.ring);
    layer.appendChild(ring);
​
    const decal = document.createElement('div');
    decal.className = 'creature-splat-decal';
    decal.style.left = `${cx}px`;
    decal.style.top = `${cy}px`;
    decal.style.width = `${palette.size}px`;
    decal.style.height = `${Math.round(palette.size * 0.72)}px`;
    decal.style.setProperty('--srot', `${((idx * 47) % 60) - 30}deg`);
    if (toned) decal.style.opacity = '0.68';
​
    if (tier === 'tiny') {
      decal.innerHTML = `<svg viewBox="0 0 80 60" class="w-full h-full"><circle cx="40" cy="30" r="8" fill="${palette.main}"/><circle cx="24" cy="22" r="4" fill="${palette.accent}"/><circle cx="56" cy="38" r="5" fill="${palette.main}"/><circle cx="48" cy="18" r="3" fill="${palette.accent}"/></svg>`;
    } else if (tier === 'aquatic') {
      decal.innerHTML = `<svg viewBox="0 0 120 84" class="w-full h-full"><path d="M22,48 Q48,20 82,36 Q104,48 92,64 Q64,74 34,62 Z" fill="${palette.main}" opacity="0.88"/><circle cx="38" cy="32" r="5" fill="${palette.accent}" opacity="0.8"/><circle cx="78" cy="28" r="4" fill="${palette.accent}" opacity="0.72"/><circle cx="94" cy="54" r="6" fill="${palette.accent}" opacity="0.65"/></svg>`;
    } else if (tier === 'medium') {
      decal.innerHTML = `<svg viewBox="0 0 140 100" class="w-full h-full"><ellipse cx="70" cy="56" rx="44" ry="22" fill="${palette.main}" opacity="0.84"/><path d="M36,44 L22,28 M98,40 L116,28 M52,70 L42,84 M92,68 L106,82" stroke="${palette.accent}" stroke-width="5" stroke-linecap="round" opacity="0.78"/></svg>`;
    } else {
      decal.innerHTML = `<svg viewBox="0 0 200 140" class="w-full h-full"><path d="M24,78 Q56,34 108,46 Q164,52 178,86 Q150,118 96,112 Q46,118 24,78 Z" fill="${palette.main}" opacity="0.88"/><path d="M44,54 L26,34 M142,48 L168,26 M78,96 L64,122 M126,94 L148,120" stroke="${palette.accent}" stroke-width="6" stroke-linecap="round" opacity="0.75"/></svg>`;
    }
​
    layer.appendChild(decal);
​
    if (e.el) {
      e.el.style.transition = 'opacity 0.22s ease-out';
      e.el.style.opacity = '0.18';
    }
  });
​
  sfxCreatureCrush(maxWeight || 1);
}
​
function stepCreatures(ts) {
  if (!creatureLastTs) creatureLastTs = ts;
  const dt = Math.min(0.05, (ts - creatureLastTs) / 1000);
  creatureLastTs = ts;
​
  const layer = document.getElementById('creatures-layer');
  const w = layer ? layer.clientWidth || 960 : 960;
  const h = layer ? layer.clientHeight || 420 : 420;
​
  if (!creaturesPaused) {
    for (const e of creatureEntities) {
      e.phase += dt * 2.4 * e.speed;
​
      if (fleeAllCreatures) {
        e.fleeVx = (e.fleeVx || 340) + dt * 420;
        e.x += e.fleeVx * dt;
        e.facing = 1;
      } else if (e.role === 'bear' && e.bearPose === 'menacing') {
        e.x = e.homeX + Math.sin(e.phase * 0.45) * 8;
        e.y = h * 0.65;
      } else if (e.role === 'run' || e.role === 'bear') {
        e.x += e.vx * e.facing * dt;
        e.y = (e.role === 'bear' ? h * 0.65 : h * 0.72) + Math.abs(Math.sin(e.phase * 2.2)) * -5;
        if (e.x < 36) { e.x = 36; e.facing = 1; }
        if (e.x > w - 150) { e.x = w - 150; e.facing = -1; }
      } else if (e.role === 'eagle' || e.role === 'griffin') {
        e.x += e.vx * e.facing * dt;
        if (e.role === 'griffin') {
          e.y = h * 0.24 + Math.sin(e.phase * 0.72) * (h * 0.11) + Math.cos(e.phase * 1.44) * 10;
        } else {
          e.y = h * 0.22 + Math.sin(e.phase * 0.85) * (h * 0.14);
        }
        if (e.x < 40) { e.x = 40; e.facing = 1; }
        if (e.x > w - 180) { e.x = w - 180; e.facing = -1; }
      } else if (e.role === 'swim') {
        e.x += e.vx * 0.65 * e.facing * dt;
        e.y = e.homeY + Math.sin(e.phase * 0.9) * 14;
        if (e.x < 24) { e.x = 24; e.facing = 1; }
        if (e.x > w - 90) { e.x = w - 90; e.facing = -1; }
      } else {
        e.x += e.vx * 0.55 * e.facing * dt;
        e.y = e.homeY + Math.sin(e.phase * 1.1) * 18;
        if (e.x < 24) { e.x = 24; e.facing = 1; }
        if (e.x > w - 90) { e.x = w - 90; e.facing = -1; }
      }
​
      const tilt = e.role === 'griffin'
        ? Math.sin(e.phase * 0.72) * 14
        : (e.role === 'eagle' ? Math.cos(e.phase * 0.85) * 12 : 0);
      e.el.style.transform = `translate3d(${e.x.toFixed(1)}px, ${e.y.toFixed(1)}px, 0) scaleX(${e.facing * e.scale}) scaleY(${e.scale}) rotate(${tilt.toFixed(1)}deg)`;
    }
  }
​
  creatureAnimId = requestAnimationFrame(stepCreatures);
}
​
function renderWorldCreatures(worldId, rng) {
  if (creatureAnimId) { cancelAnimationFrame(creatureAnimId); creatureAnimId = null; }
  creatureEntities = [];
  fleeAllCreatures = false;
  setCreaturesPaused(false);
  clearCreatureSplats();
​
  const layer = document.getElementById('creatures-layer');
  if (!layer) return;
  layer.innerHTML = '';
​
  const profile = WORLD_CREATURE_PROFILES[worldId] || WORLD_CREATURE_PROFILES.jungle_temple;
  const isArctic = ARCTIC_WORLD_IDS.has(worldId);
  const isMythic = MYTHIC_WORLD_IDS.has(worldId);
​
  const countRoll = rng();
  let count = countRoll < 0.16 ? 0
    : countRoll < 0.44 ? 1
    : countRoll < 0.66 ? 2
    : countRoll < 0.82 ? 3
    : countRoll < 0.91 ? 4
    : countRoll < 0.96 ? 5 : 6;
​
  const allowMixedTypes = count >= 2 && rng() < MIXED_TYPES_CHANCE;
  const secondaryPool = isArctic
    ? ['bird', 'bear']
    : isMythic
      ? ['bird', 'bat', 'guard', 'fly']
      : ['bird', 'lion', 'fish', 'fly'];
​
  const w = layer.clientWidth || 960;
  const h = layer.clientHeight || 420;
  const spawnPolarBear = isArctic && rng() < POLAR_BEAR_SPAWN_CHANCE;
  let polarBearsSpawned = 0;
​
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'creature-node';
    let role = profile.mode;
    let cKind = profile.kind;
    let bearPose = 'running';
​
    if (allowMixedTypes && i > 0 && rng() < 0.55) {
      cKind = secondaryPool[Math.floor(rng() * secondaryPool.length)];
      if (cKind === 'bear' && !isArctic) cKind = 'lion';
      role = cKind === 'bear' ? 'bear' : (cKind === 'lion' || cKind === 'guard') ? 'run' : cKind === 'fish' ? 'swim' : 'fly';
    } else if (isArctic && spawnPolarBear && polarBearsSpawned < 1) {
      role = 'bear';
      cKind = 'bear';
      bearPose = rng() < 0.65 ? 'menacing' : 'running';
      polarBearsSpawned++;
    } else if (isArctic) {
      role = 'fly';
      cKind = 'bird';
    }
​
    if (cKind === 'bear') el.classList.add('creature-apex-bear');
    if (cKind === 'griffin') el.classList.add('creature-apex-griffin');
    if (cKind === 'eagle') el.classList.add('creature-apex-eagle');
​
    el.innerHTML = createCreatureSvg(cKind, i, { menacing: bearPose === 'menacing' });
    layer.appendChild(el);
​
    const isGround = role === 'run' || role === 'bear';
    const isSwim = role === 'swim';
    const homeX = role === 'bear' && bearPose === 'menacing'
      ? (rng() < 0.5 ? w * 0.11 : w * 0.80)
      : (60 + rng() * (w - 120));
    const homeY = role === 'bear'
      ? h * 0.65
      : isGround
        ? h * (0.70 + rng() * 0.12)
        : isSwim
          ? h * (0.66 + rng() * 0.16)
          : h * (0.10 + rng() * 0.34);
​
    const threatScale = CREATURE_THREAT_SCALE[cKind] || 1.0;
    const jitter = 0.92 + rng() * 0.18;
    const finalScale = cKind === 'bear'
      ? (bearPose === 'menacing' ? 1.92 : 1.72)
      : threatScale * jitter;
​
    creatureEntities.push({
      el, role, kind: cKind, bearPose,
      x: role === 'run' || (role === 'bear' && bearPose === 'running') ? (rng() * w) : homeX,
      y: homeY,
      homeX, homeY,
      vx: role === 'bear' ? (105 + rng() * 55) : (role === 'run' ? 120 + rng() * 95 : 46 + rng() * 68),
      fleeVx: 0,
      phase: rng() * Math.PI * 2,
      speed: role === 'bear' && bearPose === 'menacing' ? 0.65 : (0.75 + rng() * 0.85),
      facing: rng() < 0.5 ? -1 : 1,
      scale: finalScale
    });
  }
​
  const activeEagleCount = () => creatureEntities.filter(e => e.role === 'eagle').length;
  if (activeEagleCount() < 1 && rng() < BALD_EAGLE_SPAWN_CHANCE) {
    const eagleEl = document.createElement('div');
    eagleEl.className = 'creature-node creature-apex-eagle';
    eagleEl.dataset.creatureRole = 'eagle';
    eagleEl.style.zIndex = '14';
    eagleEl.innerHTML = createCreatureSvg('eagle', 0);
    layer.appendChild(eagleEl);
    creatureEntities.push({
      el: eagleEl, role: 'eagle', kind: 'eagle', bearPose: null,
      x: w * 0.5, y: h * 0.22, homeX: w * 0.5, homeY: h * 0.22,
      vx: 110, fleeVx: 0, phase: rng() * Math.PI * 2, speed: 1.05, facing: 1, scale: CREATURE_THREAT_SCALE.eagle
    });
  }
​
  if (isMythic && rng() < GRIFFIN_SPAWN_CHANCE) {
    const griffinEl = document.createElement('div');
    griffinEl.className = 'creature-node creature-apex-griffin';
    griffinEl.dataset.creatureRole = 'griffin';
    griffinEl.style.zIndex = '15';
    griffinEl.innerHTML = createCreatureSvg('griffin', 0);
    layer.appendChild(griffinEl);
    creatureEntities.push({
      el: griffinEl, role: 'griffin', kind: 'griffin', bearPose: null,
      x: w * 0.5, y: h * 0.20, homeX: w * 0.5, homeY: h * 0.20,
      vx: 125, fleeVx: 0, phase: rng() * Math.PI * 2, speed: 1.18, facing: 1, scale: CREATURE_THREAT_SCALE.griffin
    });
  }
​
  creatureLastTs = 0;
  creatureAnimId = requestAnimationFrame(stepCreatures);
}
​
function pickWorldForRound(rng) {
  return HORIZON_WORLDS[Math.floor(rng() * HORIZON_WORLDS.length)];
}
​
function applyRandomCorridor() {
  const seedKey = mode === 'daily' ? `${activeDayKey}-r${rIdx}` : `${Date.now()}-${Math.random()}`;
  const rng = mulberry32(hashDateString(seedKey));
  const pick = arr => arr[Math.floor(rng() * arr.length)];
​
  const world = pickWorldForRound(rng);
  const wall = pick(WALL_MATERIALS);
  const light = pick(LIGHT_PRESETS);
  const particles = pick(PARTICLE_SETS);
  const weather = world.weatherId
    ? (WEATHER_OVERLAYS.find(w => w.id === world.weatherId) || WEATHER_OVERLAYS[0])
    : pick(WEATHER_OVERLAYS);
​
  const corridor = document.getElementById('corridor');
  if (corridor) corridor.style.background = world.bg;
​
  const svg = document.getElementById('horizon-svg');
  if (svg) {
    const stops = svg.querySelectorAll('#skyExitGrad stop');
    if (stops[0]) stops[0].setAttribute('stop-color', world.skyTop);
    if (stops[1]) stops[1].setAttribute('stop-color', world.skyMid);
    if (stops[2]) stops[2].setAttribute('stop-color', world.skyBot);
    const dyn = svg.querySelector('#dynamic-world-layer');
    if (dyn) dyn.innerHTML = world.scene;
    const arch = svg.querySelector('#dynamic-arch-layer');
    const archSpec = WORLD_ARCHITECTURES[world.id] || WORLD_ARCHITECTURES.jungle_temple;
    if (arch) arch.innerHTML = archSpec.svg;
  }
​
  const wL = document.getElementById('wall-left');
  const wR = document.getElementById('wall-right');
  if (wL) {
    wL.style.backgroundImage = `${wall.bg}, repeating-linear-gradient(to bottom, transparent 0px, transparent 44px, rgba(20,13,8,0.44) 44px, rgba(20,13,8,0.44) 47px)`;
    wL.style.borderRightColor = wall.border;
    wL.style.setProperty('--rune-color', wall.border);
  }
  if (wR) {
    wR.style.backgroundImage = `${wall.bg}, repeating-linear-gradient(to bottom, transparent 0px, transparent 44px, rgba(20,13,8,0.44) 44px, rgba(20,13,8,0.44) 47px)`;
    wR.style.borderLeftColor = wall.border;
    wR.style.setProperty('--rune-color', wall.border);
  }
​
  const terrain = WORLD_TERRAINS[world.id] || WORLD_TERRAINS.jungle_temple;
  const flr = document.getElementById('floor-scroll');
  if (flr) {
    flr.style.backgroundColor = terrain.base;
    flr.style.backgroundImage = terrain.img;
  }
​
  const contactGlow = document.getElementById('runner-contact-glow');
  if (contactGlow) contactGlow.setAttribute('fill', terrain.glow);
​
  const hMist = document.getElementById('horizon-mist');
  if (hMist) hMist.style.background = `linear-gradient(180deg, transparent 0%, ${terrain.mist} 50%, transparent 100%)`;
​
  document.querySelectorAll('.temple-godray').forEach(ray => {
    ray.style.background = `linear-gradient(180deg, ${light.ray} 0%, ${light.glow} 55%, transparent 100%)`;
  });
​
  const wLayer = document.getElementById('weather-overlay');
  if (wLayer) wLayer.className = `weather-layer ${weather.cls}`;
​
  activeParticleColors = particles.colors;
  seedFireflies();
  renderWorldCreatures(world.id, rng);
​
  const badge = document.getElementById('corridor-biome-badge');
  if (badge) badge.textContent = world.name;
}
​
function seedFireflies() {
  const layer = document.getElementById('fireflies-layer');
  if (!layer) return;
  layer.innerHTML = '';
  for (let i = 0; i < 20; i++) {
    const f = document.createElement('div');
    f.className = 'firefly';
    f.style.left = `${8 + Math.random() * 84}%`;
    f.style.top = `${16 + Math.random() * 70}%`;
    const col = activeParticleColors[i % activeParticleColors.length];
    f.style.background = col;
    f.style.boxShadow = `0 0 10px 2px ${col}`;
    f.style.setProperty('--dx', `${(Math.random() - 0.5) * 64}px`);
    f.style.setProperty('--dy', `${-22 - Math.random() * 48}px`);
    f.style.setProperty('--dur', `${3.6 + Math.random() * 4}s`);
    f.style.animationDelay = `${Math.random() * 3}s`;
    layer.appendChild(f);
  }
}
​
function spawnPebbles() {
  const layer = document.getElementById('pebbles-layer');
  if (!layer) return;
  layer.innerHTML = '';
  for (let i = 0; i < 14; i++) {
    const p = document.createElement('div');
    p.className = 'stone-pebble';
    const sz = 4 + Math.random() * 7;
    p.style.width = `${sz}px`; p.style.height = `${sz * 0.8}px`;
    p.style.left = `${i % 2 === 0 ? 16 + Math.random() * 14 : 70 + Math.random() * 14}%`;
    p.style.top = `${8 + Math.random() * 20}%`;
    p.style.setProperty('--px', `${(Math.random() - 0.5) * 40}px`);
    p.style.setProperty('--dur', `${0.55 + Math.random() * 0.35}s`);
    layer.appendChild(p);
  }
}
​
function spawnFallWhooshStreaks() {
  const layer = document.getElementById('particles-layer');
  if (!layer) return;
  for (let i = 0; i < 10; i++) {
    const s = document.createElement('div');
    s.className = 'whoosh-streak';
    s.style.left = `${40 + Math.random() * 20}%`;
    s.style.top = `${36 + Math.random() * 22}%`;
    s.style.animationDelay = `${i * 0.045}s`;
    layer.appendChild(s);
    setTimeout(() => s.remove(), 900);
  }
}
​
let splatIntensity = 'full';
let splatClearTimer = null;
​
function clearScreenSplat() {
  const layer = document.getElementById('screen-splat-layer');
  if (splatClearTimer) { clearTimeout(splatClearTimer); splatClearTimer = null; }
  if (layer) {
    layer.innerHTML = '';
    layer.style.opacity = '1';
    layer.style.transition = 'none';
  }
}
​
function spawnBurst(colors, count = 18, radius = 110) {
  const layer = document.getElementById('particles-layer');
  if (!layer) return;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'fx-particle';
    const sz = 5 + Math.random() * 9;
    const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const d = radius * (0.45 + Math.random() * 0.85);
    p.style.width = `${sz}px`;
    p.style.height = `${sz}px`;
    p.style.background = colors[i % colors.length];
    p.style.boxShadow = `0 0 10px ${colors[i % colors.length]}`;
    p.style.setProperty('--dx', `${Math.cos(a) * d}px`);
    p.style.setProperty('--dy', `${Math.sin(a) * d}px`);
    p.style.setProperty('--dur', `${0.45 + Math.random() * 0.38}s`);
    layer.appendChild(p);
    setTimeout(() => p.remove(), 900);
  }
}
​
function toggleIntensity() {
  sfxClick();
  splatIntensity = splatIntensity === 'full' ? 'toned' : 'full';
  const lbl = document.getElementById('intensity-label');
  if (lbl) lbl.textContent = splatIntensity === 'full' ? 'GUTS: FULL' : 'GUTS: TONED';
  showToast(splatIntensity === 'full' ? 'Full Dark Temple Guts' : 'Toned Mud & Stone Splatter');
}
​
function triggerScreenSplat() {
  const layer = document.getElementById('screen-splat-layer');
  layer.innerHTML = '';
  if (splatClearTimer) { clearTimeout(splatClearTimer); splatClearTimer = null; }
  layer.style.opacity = '1';
  layer.style.transition = 'none';
​
  const flash = document.getElementById('impact-flash');
  const isFull = splatIntensity === 'full';
  flash.style.background = isFull
    ? 'radial-gradient(circle, rgba(214,195,165,0.52), rgba(76,13,18,0.55))'
    : 'radial-gradient(circle, rgba(214,195,165,0.52), rgba(92,64,34,0.48))';
  flash.style.opacity = '0.7';
  setTimeout(() => { flash.style.opacity = '0'; }, 105);
}
