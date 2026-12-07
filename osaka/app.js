(() => {
  const CFG = window.APP_CONFIG || {};
  const PLACES = window.PLACES;
  const byId = Object.fromEntries(PLACES.map(p => [p.id, p]));
  const KIX = 'Kansai International Airport Terminal 1';
  const LS_KEY = 'osaka-trip-v1';
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const uid = () => Math.random().toString(36).slice(2, 10);

  const defaultState = () => ({
    settings: { start: '2026-12-23', days: 4, hotel: '난바 숙소', hotelQ: 'Namba Station Osaka' },
    schedule: [
      { id: uid(), day: 1, time: '10:00', name: '간사이공항 도착', q: KIX, memo: '항공편 시간으로 바꾸기 · 가이드 탭 참고' },
      { id: uid(), day: 4, time: '09:00', name: '간사이공항 도착 (출발 3시간 전)', q: KIX, memo: '면세 확인 → 체크인 순서' },
    ],
    checks: {},
    rate: null,
  });

  let state = load();
  let curDay = 1;
  let sb = null;

  function load() {
    try { return { ...defaultState(), ...JSON.parse(localStorage.getItem(LS_KEY)) }; }
    catch { return defaultState(); }
  }
  function save() {
    localStorage.setItem(LS_KEY, JSON.stringify(state));
    if (sb) pushRemote();
    render();
  }

  // ---------- 공유 (Supabase) ----------
  async function initSync() {
    if (!CFG.SUPABASE_URL || !CFG.SUPABASE_ANON_KEY) return;
    await new Promise((ok, fail) => {
      const s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
      s.onload = ok; s.onerror = fail; document.head.appendChild(s);
    });
    sb = window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_ANON_KEY);
    const { data, error } = await sb.from('trips').select('data').eq('code', CFG.TRIP_CODE).maybeSingle();
    if (error) { $('#syncStatus').textContent = '공유 연결 실패'; sb = null; return; }
    if (data?.data) { state = { ...state, ...data.data, rate: state.rate }; localStorage.setItem(LS_KEY, JSON.stringify(state)); }
    else await pushRemote();
    sb.channel('trip').on('postgres_changes',
      { event: '*', schema: 'public', table: 'trips', filter: `code=eq.${CFG.TRIP_CODE}` },
      payload => {
        const remote = payload.new?.data; if (!remote) return;
        state = { ...state, ...remote, rate: state.rate };
        localStorage.setItem(LS_KEY, JSON.stringify(state));
        render();
      }).subscribe();
    $('#syncStatus').textContent = '👨‍👩‍👧 가족 공유 중';
    render();
  }
  async function pushRemote() {
    const { rate, ...shared } = state; // 환율은 폰마다 따로
    await sb.from('trips').upsert({ code: CFG.TRIP_CODE, data: shared, updated_at: new Date().toISOString() });
  }

  // ---------- 탭 ----------
  document.querySelectorAll('nav button').forEach(b => b.onclick = () => {
    document.querySelectorAll('nav button').forEach(x => x.classList.toggle('on', x === b));
    document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.id === 'tab-' + b.dataset.tab));
    window.scrollTo(0, 0);
  });

  // ---------- 일정 ----------
  const mapSearch = q => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
  const mapDir = (a, b) => `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(a)}&destination=${encodeURIComponent(b)}&travelmode=transit`;

  function dayLabel(d) {
    const dt = new Date(state.settings.start + 'T00:00:00');
    dt.setDate(dt.getDate() + d - 1);
    const w = '일월화수목금토'[dt.getDay()];
    return `${d}일차 ${dt.getMonth() + 1}/${dt.getDate()}(${w})`;
  }

  function renderSchedule() {
    const days = Math.max(1, +state.settings.days || 1);
    if (curDay > days) curDay = days;
    $('#daybar').innerHTML = Array.from({ length: days }, (_, i) =>
      `<button data-d="${i + 1}" class="${curDay === i + 1 ? 'on' : ''}">${dayLabel(i + 1)}</button>`).join('');
    $('#daybar').querySelectorAll('button').forEach(b => b.onclick = () => { curDay = +b.dataset.d; render(); });

    const items = state.schedule.filter(s => s.day === curDay).sort((a, b) => a.time.localeCompare(b.time));
    if (!items.length) {
      $('#timeline').innerHTML = `<div class="empty">아직 일정이 없어요.<br>🍣 맛집 탭에서 골라 추가하세요.</div>`;
      return;
    }
    let prevQ = state.settings.hotelQ, prevName = state.settings.hotel;
    $('#timeline').innerHTML = items.map(it => {
      const p = it.placeId ? byId[it.placeId] : null;
      const name = p ? p.name : it.name;
      const q = p ? p.q : it.q;
      let move = '';
      if (q && prevQ && q !== prevQ) move = `<div class="move"><a href="${mapDir(prevQ, q)}" target="_blank" rel="noopener">🚇 ${esc(prevName)} → 여기 길찾기</a></div>`;
      if (q) { prevQ = q; prevName = name; }
      return `${move}<div class="item">
        <div class="top">
          <input type="time" class="time" data-id="${it.id}" value="${esc(it.time)}" style="width:auto;padding:4px;font-size:16px">
          <div class="name">${esc(name)}</div>
        </div>
        ${p ? `<div class="sub">${esc(p.menu)}${p.note ? ' · ⚠️ ' + esc(p.note) : ''}</div>` : ''}
        ${it.memo ? `<div class="sub">📝 ${esc(it.memo)}</div>` : ''}
        <div class="acts">
          ${q ? `<a class="btn small ghost" href="${mapSearch(q)}" target="_blank" rel="noopener">📍 지도</a>` : ''}
          <button class="btn small ghost" data-memo="${it.id}">메모</button>
          <button class="btn small ghost" data-del="${it.id}">삭제</button>
        </div></div>`;
    }).join('') + `<div class="move"><a href="${mapDir(prevQ, state.settings.hotelQ)}" target="_blank" rel="noopener">🏨 숙소로 돌아가는 길</a></div>`;

    $('#timeline').querySelectorAll('input.time').forEach(inp => inp.onchange = () => {
      state.schedule.find(s => s.id === inp.dataset.id).time = inp.value; save();
    });
    $('#timeline').querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
      if (!confirm('이 일정을 지울까요?')) return;
      state.schedule = state.schedule.filter(s => s.id !== b.dataset.del); save();
    });
    $('#timeline').querySelectorAll('[data-memo]').forEach(b => b.onclick = () => {
      const it = state.schedule.find(s => s.id === b.dataset.memo);
      const m = prompt('메모', it.memo || ''); if (m === null) return;
      it.memo = m; save();
    });
  }

  // ---------- 추가 다이얼로그 ----------
  function openAdd(placeId) {
    const dlg = $('#addDialog');
    const p = placeId ? byId[placeId] : null;
    $('#dlgTitle').textContent = p ? `${p.name} 추가` : '직접 일정 추가';
    $('#dlgCustom').style.display = p ? 'none' : '';
    $('#dlgName').value = ''; $('#dlgQ').value = ''; $('#dlgMemo').value = '';
    $('#dlgDay').innerHTML = Array.from({ length: +state.settings.days }, (_, i) =>
      `<option value="${i + 1}" ${curDay === i + 1 ? 'selected' : ''}>${dayLabel(i + 1)}</option>`).join('');
    dlg.onclose = () => {
      if (dlg.returnValue !== 'ok') return;
      const item = { id: uid(), day: +$('#dlgDay').value, time: $('#dlgTime').value || '12:00', memo: $('#dlgMemo').value.trim() };
      if (p) item.placeId = p.id;
      else {
        item.name = $('#dlgName').value.trim(); if (!item.name) return;
        item.q = $('#dlgQ').value.trim() || (item.name + ' Osaka');
      }
      state.schedule.push(item); curDay = item.day; save();
    };
    dlg.returnValue = ''; dlg.showModal();
  }
  $('#addCustom').onclick = () => openAdd(null);

  // ---------- 맛집 ----------
  let fArea = '전체', fCat = '전체';
  function renderPlaces() {
    const chips = (el, list, cur, set) => {
      el.innerHTML = list.map(v => `<button class="${v === cur ? 'on' : ''}">${v}</button>`).join('');
      el.querySelectorAll('button').forEach(b => b.onclick = () => { set(b.textContent); renderPlaces(); });
    };
    chips($('#areaFilters'), ['전체', '난바', '우메다', '텐마', '기타'], fArea, v => fArea = v);
    chips($('#catFilters'), ['전체', '식당', '디저트', '쇼핑'], fCat, v => fCat = v);
    const used = new Set(state.schedule.map(s => s.placeId).filter(Boolean));
    $('#placeList').innerHTML = PLACES
      .filter(p => (fArea === '전체' || p.area === fArea) && (fCat === '전체' || p.cat === fCat))
      .map(p => {
        const inSched = state.schedule.filter(s => s.placeId === p.id).map(s => s.day + '일차').join(', ');
        return `<div class="place">
          <div class="name">${esc(p.name)}<span class="badge">${p.area}</span>${used.has(p.id) ? `<span class="badge">✓ ${inSched}</span>` : ''}</div>
          <div class="meta">⭐ ${esc(p.rating)} · ${esc(p.addr)}</div>
          <div class="meta">👉 ${esc(p.menu)} <span style="color:#aaa">[${esc(p.src)}]</span></div>
          ${p.note ? `<div class="note">⚠️ ${esc(p.note)}</div>` : ''}
          <div class="acts">
            <button class="btn small" data-add="${p.id}">+ 일정에 추가</button>
            <a class="btn small ghost" href="${mapSearch(p.q)}" target="_blank" rel="noopener">📍 지도</a>
            <a class="btn small ghost" href="${mapDir(state.settings.hotelQ, p.q)}" target="_blank" rel="noopener">🚇 숙소에서 가는 길</a>
          </div></div>`;
      }).join('');
    $('#placeList').querySelectorAll('[data-add]').forEach(b => b.onclick = () => openAdd(b.dataset.add));
  }

  // ---------- 환전 ----------
  async function fetchRate() {
    if (state.rate?.manual) return;
    const sources = [
      ['https://api.frankfurter.app/latest?from=JPY&to=KRW', j => j.rates.KRW],
      ['https://open.er-api.com/v6/latest/JPY', j => j.rates.KRW],
    ];
    for (const [url, pick] of sources) {
      try {
        const r = await fetch(url); if (!r.ok) continue;
        const v = pick(await r.json());
        if (v) { state.rate = { v, at: new Date().toISOString(), manual: false }; localStorage.setItem(LS_KEY, JSON.stringify(state)); break; }
      } catch {}
    }
    renderMoney();
  }
  const fmt = n => Math.round(n).toLocaleString('ko-KR');
  function renderMoney() {
    const r = state.rate;
    if (!r) { $('#rateLine').textContent = '환율을 못 불러왔어요. 아래에서 직접 입력하세요.'; return; }
    const when = new Date(r.at).toLocaleString('ko-KR', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    $('#rateLine').textContent = `100엔 = ${(r.v * 100).toFixed(1)}원 ${r.manual ? '(직접 입력)' : `(${when} 기준)`}`;
    $('#quick').innerHTML = [100, 500, 1000, 3000, 5000, 10000].map(y => `<button data-y="${y}">¥${y.toLocaleString()} = ₩${fmt(y * r.v)}</button>`).join('');
    $('#quick').querySelectorAll('button').forEach(b => b.onclick = () => { $('#jpy').value = b.dataset.y; $('#jpy').oninput(); });
  }
  $('#jpy').oninput = () => {
    const y = +$('#jpy').value; if (!state.rate) return;
    $('#krw').value = y ? Math.round(y * state.rate.v) : '';
    $('#taxfreeHint').textContent = !y ? '' : y >= 5500
      ? '✅ 세금 포함 5,500엔 이상 → 한 가게 기준 면세(환급) 대상 가능 (식품은 5,400엔)'
      : '면세(환급)는 한 가게에서 하루 세전 5,000엔 이상부터';
  };
  $('#krw').oninput = () => {
    const w = +$('#krw').value; if (!state.rate) return;
    $('#jpy').value = w ? Math.round(w / state.rate.v) : '';
    $('#taxfreeHint').textContent = '';
  };
  $('#saveRate').onclick = () => {
    const v = +$('#manualRate').value; if (!v) return;
    state.rate = { v: v / 100, at: new Date().toISOString(), manual: true };
    localStorage.setItem(LS_KEY, JSON.stringify(state)); renderMoney();
  };
  $('#autoRate').onclick = () => { if (state.rate) state.rate.manual = false; fetchRate(); };

  // ---------- 가이드 ----------
  function renderGuide() {
    $('#arrival').innerHTML = window.GUIDE_ARRIVAL.map(s => `<li>${esc(s)}</li>`).join('') +
      `<li><a href="${mapDir(KIX, state.settings.hotelQ)}" target="_blank" rel="noopener">🚇 공항 → 숙소 구글맵 길찾기</a></li>`;
    $('#depart').innerHTML = window.GUIDE_DEPART.map(s => `<li>${esc(s)}</li>`).join('') +
      `<li><a href="${mapDir(state.settings.hotelQ, KIX)}" target="_blank" rel="noopener">🚇 숙소 → 공항 구글맵 길찾기</a></li>`;
    $('#taxfree').innerHTML = window.TAXFREE_CHECKS.map(c =>
      `<li><label><input type="checkbox" data-c="${c.id}" ${state.checks[c.id] ? 'checked' : ''}>${esc(c.text)}</label></li>`).join('');
    $('#taxfree').querySelectorAll('input').forEach(i => i.onchange = () => { state.checks[i.dataset.c] = i.checked; save(); });
  }

  // ---------- 설정 ----------
  function renderSettings() {
    const s = state.settings;
    $('#setStart').value = s.start; $('#setDays').value = s.days;
    $('#setHotel').value = s.hotel; $('#setHotelQ').value = s.hotelQ;
  }
  $('#saveSettings').onclick = () => {
    state.settings = {
      start: $('#setStart').value || state.settings.start,
      days: Math.min(14, Math.max(1, +$('#setDays').value || 1)),
      hotel: $('#setHotel').value.trim() || '숙소',
      hotelQ: $('#setHotelQ').value.trim() || 'Namba Station Osaka',
    };
    save(); alert('저장했어요');
  };
  $('#resetAll').onclick = () => {
    if (!confirm('이 폰에 저장된 일정을 모두 지울까요? (공유 중이면 가족 일정도 초기화돼요)')) return;
    state = defaultState(); save(); fetchRate();
  };

  function render() { renderSchedule(); renderPlaces(); renderGuide(); renderSettings(); renderMoney(); }

  render();
  fetchRate();
  initSync().catch(() => { $('#syncStatus').textContent = '공유 연결 실패'; });
})();
