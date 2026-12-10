const STORAGE_KEY = 'ppyong_tierlist_v2_split';

/**
 * side: 'cat' (고양이 진영) | 'dog' (강아지 진영)
 * cat: 'mythic' | 'job' | 'base' | 'etc'
 */
export const CHARACTERS = [
  // ===== 🐱 고양이 진영 =====
  // 궁극·메가 (5종)
  { id: 'ult_mainecoon', name: '메인쿤 (붕어빵 대포)', img: 'cat_mainecoon_step1.png', side: 'cat', cat: 'mythic' },
  { id: 'ult_persian', name: '페르시안 (아라비아 술탄)', img: 'cat_ult_persian_sultan.png', side: 'cat', cat: 'mythic' },
  { id: 'ult_savannah', name: '사바나캣 (아즈텍 전사)', img: 'cat_ult_savannah_aztec.png', side: 'cat', cat: 'mythic' },
  { id: 'ult_sphynx', name: '스핑크스 (파라오 대주술사)', img: 'cat_ult_sphynx_pharaoh.png', side: 'cat', cat: 'mythic' },
  { id: 'ult_tuxedo_007', name: '턱시도 (007 비밀요원)', img: 'cat_ult_tuxedo_007.png', side: 'cat', cat: 'mythic' },

  // 직업·장비 (7종)
  { id: 'job_tuxedo', name: '턱시도 (007 생선총)', img: 'cat_tuxedo_gun1.png', side: 'cat', cat: 'job' },
  { id: 'job_scottish', name: '스코티시 (낚시꾼·골드)', img: 'cat_1_fisher.png', side: 'cat', cat: 'job' },
  { id: 'job_rusblue', name: '러시안블루 (얼음 마법사)', img: 'cat_3_ice.png', side: 'cat', cat: 'job' },
  { id: 'job_exotic', name: '엑조틱 (복서)', img: 'cat_exotic_boxer.png', side: 'cat', cat: 'job' },
  { id: 'job_exotic_champ', name: '엑조틱 (챔피언 복서)', img: 'cat_exotic_boxer_champ.png', side: 'cat', cat: 'job' },
  { id: 'job_sphynx', name: '스핑크스 (이집트 주술사)', img: 'cat_sphynx_buff.png', side: 'cat', cat: 'job' },
  { id: 'job_bengal', name: '벵갈 (누워서 찰싹찰싹)', img: 'cat_bengal_lounge_slap.png', side: 'cat', cat: 'job' },

  // 기본 고양이 (12종)
  { id: 'cat_1', name: '스코티시폴드', img: 'cat_1.png', side: 'cat', cat: 'base' },
  { id: 'cat_2', name: '샴 고양이', img: 'cat_2.png', side: 'cat', cat: 'base' },
  { id: 'cat_3', name: '러시안블루', img: 'cat_3.png', side: 'cat', cat: 'base' },
  { id: 'cat_4', name: '먼치킨', img: 'cat_4.png', side: 'cat', cat: 'base' },
  { id: 'cat_5', name: '페르시안', img: 'cat_5.png', side: 'cat', cat: 'base' },
  { id: 'cat_6_base', name: '스핑크스', img: 'cat_6_base.png', side: 'cat', cat: 'base' },
  { id: 'cat_tuxedo', name: '턱시도', img: 'cat_tuxedo.png', side: 'cat', cat: 'base' },
  { id: 'cat_8', name: '치즈냥이', img: 'cat_8.png', side: 'cat', cat: 'base' },
  { id: 'cat_bengal', name: '벵갈', img: 'cat_ult_bengal.png', side: 'cat', cat: 'base' },
  { id: 'cat_mainecoon_base', name: '메인쿤 (기본)', img: 'cat_ult_mainecoon.png', side: 'cat', cat: 'base' },
  { id: 'cat_savannah_base', name: '사바나캣 (기본)', img: 'cat_ult_savannah.png', side: 'cat', cat: 'base' },
  { id: 'cat_7', name: '아메리칸 컬 (보류)', img: 'cat_7.png', side: 'cat', cat: 'base' },

  // 주인공 (고양이 쪽)
  { id: 'hero_nyang', name: '냥아치 (P1)', img: 'nyangachi.png', side: 'cat', cat: 'etc' },

  // ===== 🐶 강아지 진영 =====
  // 궁극·메가 (5종)
  { id: 'ult_doberman', name: '도베르만 (야쿠자 이레즈미)', img: 'dog_ult_doberman_yakuza.png', side: 'dog', cat: 'mythic' },
  { id: 'ult_baekgu', name: '백구 (조선 대장군)', img: 'dog_ult_baekgu_general.png', side: 'dog', cat: 'mythic' },
  { id: 'ult_husky', name: '허스키 (얼음 바이킹)', img: 'dog_ult_husky_viking.png', side: 'dog', cat: 'mythic' },
  { id: 'ult_collie_mecha', name: '보더콜리 (레드&골드 메카)', img: 'dog_ult_bordercollie_mecha.png', side: 'dog', cat: 'mythic' },
  { id: 'ult_sigor_sheriff', name: '시고르자브종 (서부 보안관)', img: 'dog_ult_sigor_sheriff.png', side: 'dog', cat: 'mythic' },

  // 직업·장비 (5종)
  { id: 'job_sigor', name: '시고르자브종 (서부 뼈총)', img: 'dog_sigor_gun1.png', side: 'dog', cat: 'job' },
  { id: 'job_corgi', name: '웰시코기 (제빵사·골드)', img: 'dog_2_baker.png', side: 'dog', cat: 'job' },
  { id: 'job_bulldog_nobelt', name: '프렌치불독 (복서)', img: 'dog_5_boxer_nobelt.png', side: 'dog', cat: 'job' },
  { id: 'job_bulldog', name: '프렌치불독 (챔피언 복서)', img: 'dog_5_boxer.png', side: 'dog', cat: 'job' },
  { id: 'job_collie', name: '보더콜리 (공대생 체크남방)', img: 'dog_ult_bordercollie.png', side: 'dog', cat: 'job' },

  // 기본 강아지 (11종)
  { id: 'dog_1', name: '시바견', img: 'dog_1.png', side: 'dog', cat: 'base' },
  { id: 'dog_2', name: '웰시코기', img: 'dog_2.png', side: 'dog', cat: 'base' },
  { id: 'dog_3', name: '푸들', img: 'dog_3.png', side: 'dog', cat: 'base' },
  { id: 'dog_4', name: '닥스훈트', img: 'dog_4.png', side: 'dog', cat: 'base' },
  { id: 'dog_5', name: '프렌치불독', img: 'dog_5.png', side: 'dog', cat: 'base' },
  { id: 'dog_6', name: '아기 허스키', img: 'dog_6.png', side: 'dog', cat: 'base' },
  { id: 'dog_7', name: '진돗개 (백구)', img: 'dog_7.png', side: 'dog', cat: 'base' },
  { id: 'dog_8', name: '포메라니안', img: 'dog_8.png', side: 'dog', cat: 'base' },
  { id: 'dog_sigor', name: '시고르자브종', img: 'dog_sigorjabjong.png', side: 'dog', cat: 'base' },
  { id: 'dog_doberman_base', name: '도베르만 (기본)', img: 'dog_ult_doberman.png', side: 'dog', cat: 'base' },
  { id: 'dog_husky_base', name: '진화 허스키 (기본)', img: 'dog_ult_husky.png', side: 'dog', cat: 'base' },

  // 주인공 (강아지 쪽)
  { id: 'hero_gae', name: '개야치 (P2)', img: 'gaeyachi.png', side: 'dog', cat: 'etc' },

  // 적 몬스터 (기타 탭에서 확인 가능)
  { id: 'mob_mouse', name: '태엽 쥐 (적)', img: 'mob_mouse.png', side: 'cat', cat: 'etc' },
  { id: 'mob_vacuum', name: '로봇청소기 (적)', img: 'mob_vacuum.png', side: 'dog', cat: 'etc' },
  { id: 'mob_bath', name: '거품 괴물 (보스)', img: 'mob_bath_boss.png', side: 'cat', cat: 'etc' },
  { id: 'mob_snack', name: '황금 간식 (보너스)', img: 'mob_golden_snack.png', side: 'dog', cat: 'etc' },
];

const CHAR_MAP = Object.fromEntries(CHARACTERS.map((c) => [c.id, c]));

const PRESET_GRADE = [
  { id: 't1', name: '신화', color: '#facc15' },
  { id: 't2', name: '전설', color: '#fb923c' },
  { id: 't3', name: '영웅', color: '#c084fc' },
  { id: 't4', name: '희귀', color: '#38bdf8' },
  { id: 't5', name: '일반', color: '#cbd5e1' },
];

const PRESET_SABCD = [
  { id: 't1', name: 'S', color: '#ff7f7f' },
  { id: 't2', name: 'A', color: '#ffbf7f' },
  { id: 't3', name: 'B', color: '#ffff7f' },
  { id: 't4', name: 'C', color: '#7fff7f' },
  { id: 't5', name: 'D', color: '#7fbfff' },
];

const EXTRA_COLORS = ['#f472b6', '#a78bfa', '#34d399', '#fbbf24', '#94a3b8'];

let state = loadState();
let currentFilter = 'all';
let draggedCharId = null;
let selectedCharId = null;

const tierBoardEl = document.getElementById('tier-board');
const catPoolEl = document.getElementById('cat-pool');
const dogPoolEl = document.getElementById('dog-pool');
const catPoolCountEl = document.getElementById('cat-pool-count');
const dogPoolCountEl = document.getElementById('dog-pool-count');
const totalCatPlacedEl = document.getElementById('total-cat-placed');
const totalDogPlacedEl = document.getElementById('total-dog-placed');
const chkShowNames = document.getElementById('chk-show-names');
const toastEl = document.getElementById('toast');

function createDefaultState(preset = PRESET_GRADE) {
  return {
    tiers: preset.map((t) => ({ ...t, catItems: [], dogItems: [] })),
    catPool: CHARACTERS.filter((c) => c.side === 'cat').map((c) => c.id),
    dogPool: CHARACTERS.filter((c) => c.side === 'dog').map((c) => c.id),
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.tiers)) return createDefaultState();

    const seen = new Set();
    for (const t of parsed.tiers) {
      t.catItems = (t.catItems || []).filter((id) => CHAR_MAP[id]?.side === 'cat' && !seen.has(id) && seen.add(id));
      t.dogItems = (t.dogItems || []).filter((id) => CHAR_MAP[id]?.side === 'dog' && !seen.has(id) && seen.add(id));
    }
    const catPool = (parsed.catPool || []).filter((id) => CHAR_MAP[id]?.side === 'cat' && !seen.has(id) && seen.add(id));
    const dogPool = (parsed.dogPool || []).filter((id) => CHAR_MAP[id]?.side === 'dog' && !seen.has(id) && seen.add(id));

    for (const c of CHARACTERS) {
      if (!seen.has(c.id)) {
        if (c.side === 'cat') catPool.push(c.id);
        else dogPool.push(c.id);
      }
    }
    return { tiers: parsed.tiers, catPool, dogPool };
  } catch {
    return createDefaultState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toastEl.classList.add('hidden'), 2000);
}

function removeCharFromEverywhere(charId) {
  state.catPool = state.catPool.filter((id) => id !== charId);
  state.dogPool = state.dogPool.filter((id) => id !== charId);
  for (const t of state.tiers) {
    t.catItems = t.catItems.filter((id) => id !== charId);
    t.dogItems = t.dogItems.filter((id) => id !== charId);
  }
}

/**
 * 캐릭터의 진영(cat/dog)에 맞는 칸으로 자동 이동
 */
function moveCharToTier(charId, targetTierId, beforeCharId = null) {
  const ch = CHAR_MAP[charId];
  if (!ch) return;

  removeCharFromEverywhere(charId);

  let list;
  if (targetTierId === 'pool') {
    list = ch.side === 'cat' ? state.catPool : state.dogPool;
  } else {
    const tier = state.tiers.find((t) => t.id === targetTierId);
    list = tier ? (ch.side === 'cat' ? tier.catItems : tier.dogItems) : null;
  }

  if (!list) {
    (ch.side === 'cat' ? state.catPool : state.dogPool).push(charId);
  } else if (beforeCharId && list.includes(beforeCharId)) {
    list.splice(list.indexOf(beforeCharId), 0, charId);
  } else {
    list.push(charId);
  }

  selectedCharId = null;
  saveState();
  render();
}

function createCharCard(charId) {
  const ch = CHAR_MAP[charId];
  const card = document.createElement('div');
  card.className = `char-card${ch.cat === 'mythic' ? ' mythic' : ''}${selectedCharId === charId ? ' selected' : ''}`;
  card.draggable = true;
  card.dataset.charId = charId;

  const img = document.createElement('img');
  img.src = `./sprites/${ch.img}`;
  img.alt = ch.name;
  img.loading = 'lazy';

  const name = document.createElement('div');
  name.className = 'char-name';
  name.textContent = ch.name;

  card.append(img, name);

  card.addEventListener('dragstart', (e) => {
    draggedCharId = charId;
    card.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', charId);
  });

  card.addEventListener('dragend', () => {
    draggedCharId = null;
    card.classList.remove('dragging');
    document.querySelectorAll('.drag-over').forEach((el) => el.classList.remove('drag-over'));
  });

  card.addEventListener('dragover', (e) => e.preventDefault());

  card.addEventListener('drop', (e) => {
    e.preventDefault();
    e.stopPropagation();
    const id = draggedCharId || e.dataTransfer.getData('text/plain');
    if (!id || id === charId) return;
    const zone = card.closest('[data-tier-id]');
    if (zone) {
      moveCharToTier(id, zone.dataset.tierId, charId);
    }
  });

  card.addEventListener('click', (e) => {
    e.stopPropagation();
    selectedCharId = selectedCharId === charId ? null : charId;
    render();
  });

  return card;
}

function attachDropzoneEvents(zoneEl, tierId) {
  zoneEl.addEventListener('dragover', (e) => {
    e.preventDefault();
    zoneEl.classList.add('drag-over');
  });

  zoneEl.addEventListener('dragleave', () => {
    zoneEl.classList.remove('drag-over');
  });

  zoneEl.addEventListener('drop', (e) => {
    e.preventDefault();
    zoneEl.classList.remove('drag-over');
    const id = draggedCharId || e.dataTransfer.getData('text/plain');
    if (id) moveCharToTier(id, tierId);
  });

  zoneEl.addEventListener('click', () => {
    if (selectedCharId) {
      moveCharToTier(selectedCharId, tierId);
    }
  });
}

function render() {
  document.body.classList.toggle('hide-names', !chkShowNames.checked);

  let totalCat = 0;
  let totalDog = 0;

  // 1. 2분할 티어 보드 렌더
  tierBoardEl.innerHTML = '';
  state.tiers.forEach((tier, idx) => {
    const cCount = tier.catItems.length;
    const dCount = tier.dogItems.length;
    totalCat += cCount;
    totalDog += dCount;

    const row = document.createElement('div');
    row.className = 'tier-row';

    // 좌측 티어 라벨 + 실시간 비율 뱃지
    const labelCell = document.createElement('div');
    labelCell.className = 'tier-label-cell';
    labelCell.style.background = tier.color;

    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'tier-name-input';
    input.value = tier.name;
    input.addEventListener('change', () => {
      tier.name = input.value.trim() || `T${idx + 1}`;
      saveState();
    });

    const ratio = document.createElement('div');
    const isBalanced = cCount === dCount && cCount > 0;
    const isEmpty = cCount === 0 && dCount === 0;
    ratio.className = `ratio-pill${isBalanced ? ' balanced' : (isEmpty ? ' empty' : '')}`;
    ratio.textContent = isBalanced ? `✓ ${cCount} : ${dCount}` : `${cCount} : ${dCount}`;

    labelCell.append(input, ratio);

    // 고양이 드롭존
    const catZone = document.createElement('div');
    const selectedSide = selectedCharId ? CHAR_MAP[selectedCharId]?.side : null;
    catZone.className = `tier-dropzone cat-zone${selectedSide === 'cat' ? ' tap-target' : ''}`;
    catZone.dataset.tierId = tier.id;
    catZone.dataset.side = 'cat';
    for (const id of tier.catItems) {
      catZone.appendChild(createCharCard(id));
    }
    attachDropzoneEvents(catZone, tier.id);

    // 강아지 드롭존
    const dogZone = document.createElement('div');
    dogZone.className = `tier-dropzone dog-zone${selectedSide === 'dog' ? ' tap-target' : ''}`;
    dogZone.dataset.tierId = tier.id;
    dogZone.dataset.side = 'dog';
    for (const id of tier.dogItems) {
      dogZone.appendChild(createCharCard(id));
    }
    attachDropzoneEvents(dogZone, tier.id);

    // 티어 컨트롤
    const controls = document.createElement('div');
    controls.className = 'tier-controls';

    const btnUp = document.createElement('button');
    btnUp.type = 'button';
    btnUp.className = 'tier-ctrl-btn';
    btnUp.textContent = '▲';
    btnUp.disabled = idx === 0;
    btnUp.addEventListener('click', () => {
      if (idx === 0) return;
      [state.tiers[idx - 1], state.tiers[idx]] = [state.tiers[idx], state.tiers[idx - 1]];
      saveState();
      render();
    });

    const btnDown = document.createElement('button');
    btnDown.type = 'button';
    btnDown.className = 'tier-ctrl-btn';
    btnDown.textContent = '▼';
    btnDown.disabled = idx === state.tiers.length - 1;
    btnDown.addEventListener('click', () => {
      if (idx === state.tiers.length - 1) return;
      [state.tiers[idx + 1], state.tiers[idx]] = [state.tiers[idx], state.tiers[idx + 1]];
      saveState();
      render();
    });

    const btnDel = document.createElement('button');
    btnDel.type = 'button';
    btnDel.className = 'tier-ctrl-btn del';
    btnDel.textContent = '✕';
    btnDel.addEventListener('click', () => {
      if (state.tiers.length <= 1) return;
      state.catPool.push(...tier.catItems);
      state.dogPool.push(...tier.dogItems);
      state.tiers.splice(idx, 1);
      saveState();
      render();
    });

    controls.append(btnUp, btnDown, btnDel);
    row.append(labelCell, catZone, dogZone, controls);
    tierBoardEl.appendChild(row);
  });

  totalCatPlacedEl.textContent = `${totalCat}마리`;
  totalDogPlacedEl.textContent = `${totalDog}마리`;

  // 2. 좌/우 미배치 풀 렌더
  catPoolEl.innerHTML = '';
  dogPoolEl.innerHTML = '';

  const visibleCats = state.catPool.filter(
    (id) => currentFilter === 'all' || CHAR_MAP[id]?.cat === currentFilter,
  );
  const visibleDogs = state.dogPool.filter(
    (id) => currentFilter === 'all' || CHAR_MAP[id]?.cat === currentFilter,
  );

  for (const id of visibleCats) catPoolEl.appendChild(createCharCard(id));
  for (const id of visibleDogs) dogPoolEl.appendChild(createCharCard(id));

  catPoolCountEl.textContent = `(남은 ${state.catPool.length}마리)`;
  dogPoolCountEl.textContent = `(남은 ${state.dogPool.length}마리)`;
}

attachDropzoneEvents(catPoolEl, 'pool');
attachDropzoneEvents(dogPoolEl, 'pool');

document.querySelectorAll('.filter-tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-tab').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    render();
  });
});

chkShowNames.addEventListener('change', () => render());

function applyPreset(preset, label) {
  const prev = state.tiers;
  state.tiers = preset.map((p, idx) => ({
    ...p,
    catItems: prev[idx]?.catItems || [],
    dogItems: prev[idx]?.dogItems || [],
  }));
  for (let i = preset.length; i < prev.length; i++) {
    state.catPool.push(...prev[i].catItems);
    state.dogPool.push(...prev[i].dogItems);
  }
  saveState();
  render();
  showToast(label);
}

document.getElementById('btn-preset-grade').addEventListener('click', () => {
  applyPreset(PRESET_GRADE, '신화~일반 등급 프리셋 적용!');
});

document.getElementById('btn-preset-sabcd').addEventListener('click', () => {
  applyPreset(PRESET_SABCD, 'S~D 프리셋 적용!');
});

document.getElementById('btn-add-tier').addEventListener('click', () => {
  const color = EXTRA_COLORS[state.tiers.length % EXTRA_COLORS.length];
  state.tiers.push({
    id: `t_${Date.now()}`,
    name: `T${state.tiers.length + 1}`,
    color,
    catItems: [],
    dogItems: [],
  });
  saveState();
  render();
});

document.getElementById('btn-reset').addEventListener('click', () => {
  for (const t of state.tiers) {
    t.catItems = [];
    t.dogItems = [];
  }
  state.catPool = CHARACTERS.filter((c) => c.side === 'cat').map((c) => c.id);
  state.dogPool = CHARACTERS.filter((c) => c.side === 'dog').map((c) => c.id);
  selectedCharId = null;
  saveState();
  render();
  showToast('모든 배치를 초기화했습니다.');
});

// 텍스트 복사 (고양이 vs 강아지 비율 포함)
document.getElementById('btn-copy-text').addEventListener('click', async () => {
  const lines = ['[냥아치 vs 개야치 · 2분할 티어리스트]'];
  for (const t of state.tiers) {
    const cats = t.catItems.map((id) => CHAR_MAP[id]?.name || id).join(', ') || '없음';
    const dogs = t.dogItems.map((id) => CHAR_MAP[id]?.name || id).join(', ') || '없음';
    lines.push(`\n■ ${t.name} (고양이 ${t.catItems.length} : 강아지 ${t.dogItems.length})`);
    lines.push(`  - 고양이: ${cats}`);
    lines.push(`  - 강아지: ${dogs}`);
  }
  try {
    await navigator.clipboard.writeText(lines.join('\n'));
    showToast('2분할 티어리스트 텍스트를 복사했습니다!');
  } catch {
    showToast('복사 권한이 없습니다.');
  }
});

// PNG 이미지 내보내기 (2분할 레이아웃 그대로 저장)
document.getElementById('btn-export-png').addEventListener('click', async () => {
  const showNames = chkShowNames.checked;
  const labelW = 116;
  const cardW = showNames ? 82 : 72;
  const cardH = showNames ? 98 : 76;
  const gap = 8;
  const pad = 12;
  const sideCols = 5;
  const sideW = pad * 2 + sideCols * cardW + (sideCols - 1) * gap;
  const boardW = labelW + sideW * 2;

  const rowHeights = state.tiers.map((t) => {
    const catRows = Math.max(1, Math.ceil(t.catItems.length / sideCols));
    const dogRows = Math.max(1, Math.ceil(t.dogItems.length / sideCols));
    const rows = Math.max(catRows, dogRows);
    return pad * 2 + rows * cardH + (rows - 1) * gap;
  });

  const headerH = 84;
  const totalH = headerH + rowHeights.reduce((a, b) => a + b, 0) + 10;

  const canvas = document.createElement('canvas');
  canvas.width = boardW;
  canvas.height = totalH;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#141724';
  ctx.fillRect(0, 0, boardW, totalH);

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 22px sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('냥아치 vs 개야치 · 고양이/강아지 2분할 티어리스트', 16, 26);

  // 컬럼 헤더 바
  const colY = 50;
  const colH = 34;
  ctx.fillStyle = '#1d243b';
  ctx.fillRect(0, colY, labelW, colH);
  ctx.fillStyle = '#3b2439';
  ctx.fillRect(labelW, colY, sideW, colH);
  ctx.fillStyle = '#1c2f45';
  ctx.fillRect(labelW + sideW, colY, sideW, colH);

  ctx.font = '800 14px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#cbd5f5';
  ctx.fillText('티어 / 비율', labelW * 0.5, colY + colH * 0.5);
  ctx.fillStyle = '#fbcfe8';
  ctx.fillText('고양이 진영', labelW + sideW * 0.5, colY + colH * 0.5);
  ctx.fillStyle = '#bae6fd';
  ctx.fillText('강아지 진영', labelW + sideW * 1.5, colY + colH * 0.5);

  const loadImg = (src) =>
    new Promise((resolve) => {
      const im = new Image();
      im.onload = () => resolve(im);
      im.onerror = () => resolve(null);
      im.src = src;
    });

  const drawCards = async (items, baseX, baseY) => {
    for (let j = 0; j < items.length; j++) {
      const ch = CHAR_MAP[items[j]];
      const c = j % sideCols;
      const r = Math.floor(j / sideCols);
      const cx = baseX + pad + c * (cardW + gap);
      const cy = baseY + pad + r * (cardH + gap);

      ctx.fillStyle = ch.cat === 'mythic' ? '#fffbeb' : '#ffffff';
      ctx.strokeStyle = ch.cat === 'mythic' ? '#f59e0b' : '#242238';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(cx, cy, cardW, cardH, 10);
      ctx.fill();
      ctx.stroke();

      const im = await loadImg(`./sprites/${ch.img}`);
      if (im) {
        const imgBox = 60;
        const scale = Math.min(imgBox / im.width, imgBox / im.height);
        const dw = im.width * scale;
        const dh = im.height * scale;
        ctx.drawImage(im, cx + (cardW - dw) * 0.5, cy + 5 + (imgBox - dh) * 0.5, dw, dh);
      }

      if (showNames) {
        ctx.fillStyle = '#1e293b';
        ctx.font = '800 9.5px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        const shortName = ch.name.length > 10 ? ch.name.slice(0, 9) + '…' : ch.name;
        ctx.fillText(shortName, cx + cardW * 0.5, cy + cardH - 4);
      }
    }
  };

  let y = headerH;
  for (let i = 0; i < state.tiers.length; i++) {
    const tier = state.tiers[i];
    const rh = rowHeights[i];

    ctx.fillStyle = tier.color;
    ctx.fillRect(0, y, labelW, rh - 2);
    ctx.fillStyle = '#111827';
    ctx.font = '900 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(tier.name, labelW * 0.5, y + rh * 0.42);
    ctx.font = '800 12px sans-serif';
    ctx.fillText(`${tier.catItems.length} : ${tier.dogItems.length}`, labelW * 0.5, y + rh * 0.64);

    // 고양이 영역
    ctx.fillStyle = '#211c2d';
    ctx.fillRect(labelW, y, sideW - 1, rh - 2);
    // 강아지 영역
    ctx.fillStyle = '#192234';
    ctx.fillRect(labelW + sideW + 1, y, sideW - 1, rh - 2);

    await drawCards(tier.catItems, labelW, y);
    await drawCards(tier.dogItems, labelW + sideW, y);

    y += rh;
  }

  const link = document.createElement('a');
  link.download = 'ppyong_tierlist_cat_vs_dog.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
  showToast('2분할 티어리스트 PNG 이미지를 저장했습니다!');
});

render();
