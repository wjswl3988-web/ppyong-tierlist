const STORAGE_KEY = 'ppyong_tierlist_v1';

export const CHARACTERS = [
  // 궁극 진화 / 특별 변신 (8종)
  { id: 'ult_mainecoon', name: '메인쿤 (붕어빵 대포)', img: 'cat_mainecoon_step1.png', cat: 'mythic' },
  { id: 'ult_persian', name: '페르시안 (아라비아 술탄)', img: 'cat_ult_persian_sultan.png', cat: 'mythic' },
  { id: 'ult_savannah', name: '사바나캣 (아즈텍 전사)', img: 'cat_ult_savannah_aztec.png', cat: 'mythic' },
  { id: 'ult_sphynx', name: '스핑크스 (파라오 대주술사)', img: 'cat_ult_sphynx_pharaoh.png', cat: 'mythic' },
  { id: 'ult_doberman', name: '도베르만 (야쿠자 이레즈미)', img: 'dog_ult_doberman_yakuza.png', cat: 'mythic' },
  { id: 'ult_baekgu', name: '백구 (조선 대장군)', img: 'dog_ult_baekgu_general.png', cat: 'mythic' },
  { id: 'ult_husky', name: '허스키 (얼음 바이킹)', img: 'dog_ult_husky_viking.png', cat: 'mythic' },
  { id: 'ult_collie_mecha', name: '보더콜리 (레드&골드 메카)', img: 'dog_ult_bordercollie_mecha.png', cat: 'mythic' },
  { id: 'ult_sigor_sheriff', name: '시고르자브종 (서부 보안관)', img: 'dog_ult_sigor_sheriff.png', cat: 'mythic' },
  { id: 'ult_tuxedo_007', name: '턱시도 (007 비밀요원)', img: 'cat_ult_tuxedo_007.png', cat: 'mythic' },

  // 직업 · 장비 업그레이드 2등신 (12종)
  { id: 'job_tuxedo', name: '턱시도 (007 생선총)', img: 'cat_tuxedo_gun1.png', cat: 'job' },
  { id: 'job_scottish', name: '스코티시 (낚시꾼·골드)', img: 'cat_1_fisher.png', cat: 'job' },
  { id: 'job_rusblue', name: '러시안블루 (얼음 마법사)', img: 'cat_3_ice.png', cat: 'job' },
  { id: 'job_exotic', name: '엑조틱 (복서)', img: 'cat_exotic_boxer.png', cat: 'job' },
  { id: 'job_exotic_champ', name: '엑조틱 (챔피언 복서)', img: 'cat_exotic_boxer_champ.png', cat: 'job' },
  { id: 'job_sphynx', name: '스핑크스 (이집트 주술사)', img: 'cat_sphynx_buff.png', cat: 'job' },
  { id: 'job_bengal', name: '벵갈 (누워서 찰싹찰싹)', img: 'cat_bengal_lounge_slap.png', cat: 'job' },
  { id: 'job_sigor', name: '시고르자브종 (서부 뼈총)', img: 'dog_sigor_gun1.png', cat: 'job' },
  { id: 'job_corgi', name: '웰시코기 (제빵사·골드)', img: 'dog_2_baker.png', cat: 'job' },
  { id: 'job_bulldog_nobelt', name: '프렌치불독 (복서)', img: 'dog_5_boxer_nobelt.png', cat: 'job' },
  { id: 'job_bulldog', name: '프렌치불독 (챔피언 복서)', img: 'dog_5_boxer.png', cat: 'job' },
  { id: 'job_collie', name: '보더콜리 (공대생 체크남방)', img: 'dog_ult_bordercollie.png', cat: 'job' },

  // 기본 고양이 진영 (12종)
  { id: 'cat_1', name: '스코티시폴드', img: 'cat_1.png', cat: 'cat' },
  { id: 'cat_2', name: '샴 고양이', img: 'cat_2.png', cat: 'cat' },
  { id: 'cat_3', name: '러시안블루', img: 'cat_3.png', cat: 'cat' },
  { id: 'cat_4', name: '먼치킨', img: 'cat_4.png', cat: 'cat' },
  { id: 'cat_5', name: '페르시안', img: 'cat_5.png', cat: 'cat' },
  { id: 'cat_6_base', name: '스핑크스', img: 'cat_6_base.png', cat: 'cat' },
  { id: 'cat_tuxedo', name: '턱시도', img: 'cat_tuxedo.png', cat: 'cat' },
  { id: 'cat_8', name: '치즈냥이', img: 'cat_8.png', cat: 'cat' },
  { id: 'cat_bengal', name: '벵갈', img: 'cat_ult_bengal.png', cat: 'cat' },
  { id: 'cat_mainecoon_base', name: '메인쿤 (기본)', img: 'cat_ult_mainecoon.png', cat: 'cat' },
  { id: 'cat_savannah_base', name: '사바나캣 (기본)', img: 'cat_ult_savannah.png', cat: 'cat' },
  { id: 'cat_7', name: '아메리칸 컬 (보류)', img: 'cat_7.png', cat: 'cat' },

  // 기본 강아지 진영 (11종)
  { id: 'dog_1', name: '시바견', img: 'dog_1.png', cat: 'dog' },
  { id: 'dog_2', name: '웰시코기', img: 'dog_2.png', cat: 'dog' },
  { id: 'dog_3', name: '푸들', img: 'dog_3.png', cat: 'dog' },
  { id: 'dog_4', name: '닥스훈트', img: 'dog_4.png', cat: 'dog' },
  { id: 'dog_5', name: '프렌치불독', img: 'dog_5.png', cat: 'dog' },
  { id: 'dog_6', name: '아기 허스키', img: 'dog_6.png', cat: 'dog' },
  { id: 'dog_7', name: '진돗개 (백구)', img: 'dog_7.png', cat: 'dog' },
  { id: 'dog_8', name: '포메라니안', img: 'dog_8.png', cat: 'dog' },
  { id: 'dog_sigor', name: '시고르자브종', img: 'dog_sigorjabjong.png', cat: 'dog' },
  { id: 'dog_doberman_base', name: '도베르만 (기본)', img: 'dog_ult_doberman.png', cat: 'dog' },
  { id: 'dog_husky_base', name: '진화 허스키 (기본)', img: 'dog_ult_husky.png', cat: 'dog' },

  // 주인공 & 적 몬스터 (6종)
  { id: 'hero_nyang', name: '냥아치 (P1)', img: 'nyangachi.png', cat: 'etc' },
  { id: 'hero_gae', name: '개야치 (P2)', img: 'gaeyachi.png', cat: 'etc' },
  { id: 'mob_mouse', name: '태엽 쥐 (적)', img: 'mob_mouse.png', cat: 'etc' },
  { id: 'mob_vacuum', name: '로봇청소기 (적)', img: 'mob_vacuum.png', cat: 'etc' },
  { id: 'mob_bath', name: '거품 괴물 (보스)', img: 'mob_bath_boss.png', cat: 'etc' },
  { id: 'mob_snack', name: '황금 간식 (보너스)', img: 'mob_golden_snack.png', cat: 'etc' },
];

const CHAR_MAP = Object.fromEntries(CHARACTERS.map((c) => [c.id, c]));

const PRESET_SABCD = [
  { id: 't1', name: 'S', color: '#ff7f7f' },
  { id: 't2', name: 'A', color: '#ffbf7f' },
  { id: 't3', name: 'B', color: '#ffff7f' },
  { id: 't4', name: 'C', color: '#7fff7f' },
  { id: 't5', name: 'D', color: '#7fbfff' },
];

const PRESET_GRADE = [
  { id: 't1', name: '신화', color: '#facc15' },
  { id: 't2', name: '전설', color: '#fb923c' },
  { id: 't3', name: '영웅', color: '#c084fc' },
  { id: 't4', name: '희귀', color: '#38bdf8' },
  { id: 't5', name: '일반', color: '#cbd5e1' },
];

const EXTRA_COLORS = ['#f472b6', '#a78bfa', '#34d399', '#fbbf24', '#94a3b8'];

let state = loadState();
let currentFilter = 'all';
let draggedCharId = null;
let selectedCharId = null;

const tierBoardEl = document.getElementById('tier-board');
const poolEl = document.getElementById('unranked-pool');
const poolCountEl = document.getElementById('pool-count');
const chkShowNames = document.getElementById('chk-show-names');
const toastEl = document.getElementById('toast');

function createDefaultState(preset = PRESET_SABCD) {
  return {
    tiers: preset.map((t) => ({ ...t, items: [] })),
    pool: CHARACTERS.map((c) => c.id),
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.tiers)) return createDefaultState();

    // 새 캐릭터가 추가되었거나 누락된 항목 보정
    const seen = new Set();
    for (const t of parsed.tiers) {
      t.items = (t.items || []).filter((id) => CHAR_MAP[id] && !seen.has(id) && seen.add(id));
    }
    const pool = (parsed.pool || []).filter((id) => CHAR_MAP[id] && !seen.has(id) && seen.add(id));
    for (const c of CHARACTERS) {
      if (!seen.has(c.id)) pool.push(c.id);
    }
    return { tiers: parsed.tiers, pool };
  } catch {
    return createDefaultState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toastEl.classList.add('hidden'), 2000);
}

function removeCharFromEverywhere(charId) {
  state.pool = state.pool.filter((id) => id !== charId);
  for (const t of state.tiers) {
    t.items = t.items.filter((id) => id !== charId);
  }
}

function moveCharToTarget(charId, targetTierId, beforeCharId = null) {
  if (!CHAR_MAP[charId]) return;
  removeCharFromEverywhere(charId);

  const list =
    targetTierId === 'pool'
      ? state.pool
      : state.tiers.find((t) => t.id === targetTierId)?.items;

  if (!list) {
    state.pool.push(charId);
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

  card.appendChild(img);
  card.appendChild(name);

  // PC Drag & Drop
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

  // 카드 위에 드롭 시 해당 카드 앞에 삽입
  card.addEventListener('dragover', (e) => {
    e.preventDefault();
  });

  card.addEventListener('drop', (e) => {
    e.preventDefault();
    e.stopPropagation();
    const id = draggedCharId || e.dataTransfer.getData('text/plain');
    if (!id || id === charId) return;
    const zone = card.closest('[data-tier-id]');
    if (zone) {
      moveCharToTarget(id, zone.dataset.tierId, charId);
    }
  });

  // 모바일/PC 겸용 탭 선택 -> 티어 행 클릭 이동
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
    if (id) moveCharToTarget(id, tierId);
  });

  zoneEl.addEventListener('click', () => {
    if (selectedCharId) {
      moveCharToTarget(selectedCharId, tierId);
    }
  });
}

function render() {
  document.body.classList.toggle('hide-names', !chkShowNames.checked);

  // 1. 티어 보드 렌더
  tierBoardEl.innerHTML = '';
  state.tiers.forEach((tier, idx) => {
    const row = document.createElement('div');
    row.className = 'tier-row';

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
    labelCell.appendChild(input);

    const dropzone = document.createElement('div');
    dropzone.className = `tier-dropzone${selectedCharId ? ' tap-target' : ''}`;
    dropzone.dataset.tierId = tier.id;
    for (const charId of tier.items) {
      dropzone.appendChild(createCharCard(charId));
    }
    attachDropzoneEvents(dropzone, tier.id);

    const controls = document.createElement('div');
    controls.className = 'tier-controls';

    const btnUp = document.createElement('button');
    btnUp.type = 'button';
    btnUp.className = 'tier-ctrl-btn';
    btnUp.textContent = '▲';
    btnUp.title = '위로 이동';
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
    btnDown.title = '아래로 이동';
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
    btnDel.title = '티어 삭제 (캐릭터는 풀로 복귀)';
    btnDel.addEventListener('click', () => {
      if (state.tiers.length <= 1) return;
      state.pool.push(...tier.items);
      state.tiers.splice(idx, 1);
      saveState();
      render();
    });

    controls.append(btnUp, btnDown, btnDel);
    row.append(labelCell, dropzone, controls);
    tierBoardEl.appendChild(row);
  });

  // 2. 미배치 풀 렌더
  poolEl.innerHTML = '';
  const visiblePool = state.pool.filter(
    (id) => currentFilter === 'all' || CHAR_MAP[id]?.cat === currentFilter,
  );
  for (const charId of visiblePool) {
    poolEl.appendChild(createCharCard(charId));
  }
  poolCountEl.textContent = `(남은 ${state.pool.length} / 전체 ${CHARACTERS.length})`;
}

// 풀 드롭존 이벤트
attachDropzoneEvents(poolEl, 'pool');

// 필터 탭
document.querySelectorAll('.filter-tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-tab').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    render();
  });
});

chkShowNames.addEventListener('change', () => render());

// 프리셋 버튼
document.getElementById('btn-preset-grade').addEventListener('click', () => {
  const allItems = state.tiers.map((t) => t.items);
  state.tiers = PRESET_GRADE.map((p, idx) => ({
    ...p,
    items: allItems[idx] || [],
  }));
  // 기존 티어가 5개보다 많았다면 나머지는 풀로 복귀
  for (let i = PRESET_GRADE.length; i < allItems.length; i++) {
    state.pool.push(...allItems[i]);
  }
  saveState();
  render();
  showToast('일반~신화 등급 프리셋 적용!');
});

document.getElementById('btn-preset-sabcd').addEventListener('click', () => {
  const allItems = state.tiers.map((t) => t.items);
  state.tiers = PRESET_SABCD.map((p, idx) => ({
    ...p,
    items: allItems[idx] || [],
  }));
  for (let i = PRESET_SABCD.length; i < allItems.length; i++) {
    state.pool.push(...allItems[i]);
  }
  saveState();
  render();
  showToast('S~D 프리셋 적용!');
});

document.getElementById('btn-add-tier').addEventListener('click', () => {
  const color = EXTRA_COLORS[state.tiers.length % EXTRA_COLORS.length];
  state.tiers.push({
    id: `t_${Date.now()}`,
    name: `T${state.tiers.length + 1}`,
    color,
    items: [],
  });
  saveState();
  render();
});

document.getElementById('btn-reset').addEventListener('click', () => {
  for (const t of state.tiers) {
    t.items = [];
  }
  state.pool = CHARACTERS.map((c) => c.id);
  selectedCharId = null;
  saveState();
  render();
  showToast('모든 배치를 초기화했습니다.');
});

// 텍스트 복사
document.getElementById('btn-copy-text').addEventListener('click', async () => {
  const lines = ['[냥아치 & 개야치 티어리스트]'];
  for (const t of state.tiers) {
    const names = t.items.map((id) => CHAR_MAP[id]?.name || id).join(', ');
    lines.push(`${t.name}: ${names || '(비어있음)'}`);
  }
  try {
    await navigator.clipboard.writeText(lines.join('\n'));
    showToast('티어리스트 텍스트를 클립보드에 복사했습니다!');
  } catch {
    showToast('복사 권한이 없습니다.');
  }
});

// PNG 이미지 내보내기
document.getElementById('btn-export-png').addEventListener('click', async () => {
  const showNames = chkShowNames.checked;
  const labelW = 120;
  const cardW = showNames ? 88 : 78;
  const cardH = showNames ? 104 : 80;
  const gap = 8;
  const pad = 12;
  const cols = 10;
  const boardW = labelW + pad * 2 + cols * cardW + (cols - 1) * gap;

  const rowHeights = state.tiers.map((t) => {
    const rows = Math.max(1, Math.ceil(t.items.length / cols));
    return pad * 2 + rows * cardH + (rows - 1) * gap;
  });

  const headerH = 52;
  const totalH = headerH + rowHeights.reduce((a, b) => a + b, 0) + 12;

  const canvas = document.createElement('canvas');
  canvas.width = boardW;
  canvas.height = totalH;
  const ctx = canvas.getContext('2d');

  // 배경
  ctx.fillStyle = '#141724';
  ctx.fillRect(0, 0, boardW, totalH);

  // 타이틀
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 22px sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('냥아치 & 개야치 · 캐릭터 티어리스트', 18, headerH * 0.5);

  // 이미지 프리로드
  const loadImg = (src) =>
    new Promise((resolve) => {
      const im = new Image();
      im.onload = () => resolve(im);
      im.onerror = () => resolve(null);
      im.src = src;
    });

  let y = headerH;
  for (let i = 0; i < state.tiers.length; i++) {
    const tier = state.tiers[i];
    const rh = rowHeights[i];

    // 라벨 셀
    ctx.fillStyle = tier.color;
    ctx.fillRect(0, y, labelW, rh - 2);
    ctx.fillStyle = '#111827';
    ctx.font = '900 22px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(tier.name, labelW * 0.5, y + rh * 0.5);

    // 콘텐츠 셀
    ctx.fillStyle = '#1a2033';
    ctx.fillRect(labelW, y, boardW - labelW, rh - 2);

    // 카드 그리기
    for (let j = 0; j < tier.items.length; j++) {
      const ch = CHAR_MAP[tier.items[j]];
      const c = j % cols;
      const r = Math.floor(j / cols);
      const cx = labelW + pad + c * (cardW + gap);
      const cy = y + pad + r * (cardH + gap);

      ctx.fillStyle = ch.cat === 'mythic' ? '#fffbeb' : '#ffffff';
      ctx.strokeStyle = ch.cat === 'mythic' ? '#f59e0b' : '#242238';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(cx, cy, cardW, cardH, 10);
      ctx.fill();
      ctx.stroke();

      const im = await loadImg(`./sprites/${ch.img}`);
      if (im) {
        const imgBox = 66;
        const scale = Math.min(imgBox / im.width, imgBox / im.height);
        const dw = im.width * scale;
        const dh = im.height * scale;
        ctx.drawImage(im, cx + (cardW - dw) * 0.5, cy + 6 + (imgBox - dh) * 0.5, dw, dh);
      }

      if (showNames) {
        ctx.fillStyle = '#1e293b';
        ctx.font = '800 10px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        const shortName = ch.name.length > 10 ? ch.name.slice(0, 9) + '…' : ch.name;
        ctx.fillText(shortName, cx + cardW * 0.5, cy + cardH - 5);
      }
    }

    y += rh;
  }

  const link = document.createElement('a');
  link.download = 'ppyong_tierlist.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
  showToast('티어리스트 PNG 이미지를 저장했습니다!');
});

render();
