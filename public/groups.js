/* groups.js — группы в одной комнате: у каждой группы своя игра, учеников делит учитель или случайно. */
(function () {
  const TX = {
    ru: { groups: '👥 Группы', gTitle: 'Разделить на группы', gCount: 'Сколько групп', gGroupN: 'Группа', gHow: 'Как разделить учеников', gRandom: '🎲 Случайно', gManual: '✋ Вручную', gAuto: 'Авто', gSplit: 'Разделить', gCancel: 'Отмена', gStartAll: '▶ Начать все группы', gStart: '▶ Начать', gOpen: 'Открыть', gBack: '← К общей комнате', gUngroup: 'Распустить группы', gPlayers: 'уч.', gCode: 'код', gHint: 'Ученики сами перейдут в свою группу. Каждая группа играет в свою игру, у неё свой рейтинг и таймер.', gPick: 'Выберите игру для каждой группы', gManHint: 'Кого не назначили — распределятся сами.', gOf: 'Вы в группе' },
    en: { groups: '👥 Groups', gTitle: 'Split into groups', gCount: 'Number of groups', gGroupN: 'Group', gHow: 'How to split the students', gRandom: '🎲 Random', gManual: '✋ Manually', gAuto: 'Auto', gSplit: 'Split', gCancel: 'Cancel', gStartAll: '▶ Start all groups', gStart: '▶ Start', gOpen: 'Open', gBack: '← Back to the main room', gUngroup: 'Disband groups', gPlayers: 'pupils', gCode: 'code', gHint: 'Students move to their group by themselves. Each group plays its own game with its own ranking and timer.', gPick: 'Choose a game for each group', gManHint: 'Anyone not assigned will be placed automatically.', gOf: 'You are in group' },
    uz: { groups: '👥 Guruhlar', gTitle: 'Guruhlarga boʻlish', gCount: 'Guruhlar soni', gGroupN: 'Guruh', gHow: 'Oʻquvchilarni qanday boʻlish', gRandom: '🎲 Tasodifiy', gManual: '✋ Qoʻlda', gAuto: 'Avto', gSplit: 'Boʻlish', gCancel: 'Bekor qilish', gStartAll: '▶ Barcha guruhlarni boshlash', gStart: '▶ Boshlash', gOpen: 'Ochish', gBack: '← Umumiy xonaga', gUngroup: 'Guruhlarni tarqatish', gPlayers: 'oʻq.', gCode: 'kod', gHint: 'Oʻquvchilar oʻz guruhiga oʻzlari oʻtadi. Har bir guruh oʻz oʻyinini oʻynaydi, oʻz reytingi va taymeri bor.', gPick: 'Har bir guruh uchun oʻyin tanlang', gManHint: 'Tayinlanmaganlar avtomatik taqsimlanadi.', gOf: 'Siz guruhdasiz' }
  };
  for (const l of ['ru', 'en', 'uz']) Object.assign(T[l], TX[l]);

  const DEF = ['plants', 'zombie', 'snake', 'maze', 'knight', 'ufo'].filter(k => MODE_KEYS.includes(k));
  const gameOpts = sel => MODE_CATS.map(c => `<optgroup label="${esc(t('cat_' + c.id))}">` + c.modes.map(k => `<option value="${k}" ${k === sel ? 'selected' : ''}>${MODE_ICO[k] || ''} ${esc(t(k + '_n'))}</option>`).join('') + '</optgroup>').join('');
  const kids = () => (S ? S.players : []).filter(p => !p.god && !p.bot);

  window.openGroups = function () {
    if (!IS_ADMIN || !S) return;
    const ov = document.createElement('div'); ov.id = 'gOv';
    ov.style.cssText = 'position:fixed;inset:0;background:rgba(5,2,20,.8);z-index:80;display:flex;align-items:center;justify-content:center;padding:14px';
    ov.innerHTML = `<div class="card" style="max-width:720px;width:100%;max-height:92vh;overflow:auto;text-align:left">
      <h2>${t('gTitle')}</h2><p class="muted">${t('gHint')}</p>
      <label>${t('gCount')}</label><select id="gN">${[2, 3, 4, 5, 6].map(n => `<option>${n}</option>`).join('')}</select>
      <label>${t('gPick')}</label><div id="gRows"></div>
      <label>${t('gHow')}</label>
      <div class="row"><label style="margin:0"><input type="radio" name="gA" value="random" checked style="width:auto"> ${t('gRandom')}</label><label style="margin:0"><input type="radio" name="gA" value="manual" style="width:auto"> ${t('gManual')}</label></div>
      <div id="gMan" style="display:none;margin-top:8px"></div>
      <div class="err" id="gErr"></div>
      <div class="row" style="margin-top:14px;justify-content:flex-end"><button class="gray" id="gX">${t('gCancel')}</button><button class="lime" id="gOk">${t('gSplit')}</button></div></div>`;
    document.body.appendChild(ov);
    const n = () => +$('#gN').value;
    const rows = () => {
      const old = [...ov.querySelectorAll('.gSel')].map(x => x.value);
      $('#gRows').innerHTML = Array.from({ length: n() }, (_, i) => `<div class="row" style="margin:6px 0;flex-wrap:nowrap"><span class="pill" style="min-width:88px;text-align:center">${t('gGroupN')} ${i + 1}</span><select class="gSel">${gameOpts(old[i] || DEF[i % DEF.length])}</select></div>`).join('');
      man();
    };
    const man = () => {
      const old = {}; ov.querySelectorAll('.gM').forEach(x => old[x.dataset.id] = x.value);
      $('#gMan').innerHTML = `<p class="muted" style="margin:0 0 6px">${t('gManHint')}</p><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:6px">` +
        kids().map(p => `<div class="row" style="flex-wrap:nowrap;gap:6px"><span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${p.emoji} ${esc(p.name)}</span><select class="gM" data-id="${p.id}" style="width:92px;padding:6px"><option value="0">${t('gAuto')}</option>${Array.from({ length: n() }, (_, i) => `<option value="${i + 1}" ${String(old[p.id]) === String(i + 1) ? 'selected' : ''}>${i + 1}</option>`).join('')}</select></div>`).join('') + '</div>';
    };
    $('#gN').onchange = rows;
    ov.querySelectorAll('input[name=gA]').forEach(r => r.onchange = () => { $('#gMan').style.display = ov.querySelector('input[name=gA]:checked').value === 'manual' ? '' : 'none'; });
    $('#gX').onclick = () => ov.remove();
    $('#gOk').onclick = async () => {
      const groups = [...ov.querySelectorAll('.gSel')].map(x => ({ mode: x.value }));
      const assign = ov.querySelector('input[name=gA]:checked').value, manual = {};
      ov.querySelectorAll('.gM').forEach(x => { if (+x.value) manual[x.dataset.id] = +x.value; });
      try { await A('/api/groups', { groups, assign, manual }); ov.remove(); } catch (e) { $('#gErr').textContent = e.message; }
    };
    rows();
  };

  window.groupsPanel = function () {
    if (!S) return '';
    if (S.parent) return `<div class="card" style="margin-bottom:10px;padding:10px 14px"><div class="row" style="justify-content:space-between"><span class="pill y">${t('gGroupN')} ${S.groupNo}</span><button class="sm gray" onclick="gBack()">${t('gBack')}</button></div></div>`;
    if (!S.groups) return '';
    const mem = g => g.names.map(esc).join(', ');
    return `<div class="card" style="margin-bottom:12px;padding:12px 14px"><div class="row" style="justify-content:space-between"><h3 style="margin:0">${t('groups')}</h3><div class="row"><button class="sm lime" onclick="gStartAll()">${t('gStartAll')}</button><button class="sm gray" onclick="gUngroup()">${t('gUngroup')}</button></div></div>` +
      S.groups.map(g => `<div style="margin-top:10px;padding-top:8px;border-top:1px solid var(--line)"><div class="row" style="justify-content:space-between"><span><b>${t('gGroupN')} ${g.no}</b> · ${MODE_ICO[g.mode] || ''} ${esc(t(g.mode + '_n'))} · ${g.names.length} ${t('gPlayers')} · <span class="muted">${t('gCode')} ${g.code}</span></span><span class="row"><button class="sm" onclick="gStart('${g.code}')">${t('gStart')}</button><button class="sm gray" onclick="gOpen('${g.code}')">${t('gOpen')}</button></span></div><div class="muted" style="font-size:13px;margin-top:4px">${mem(g)}</div></div>`).join('') + '</div>';
  };
  const swap = code => { acode = code; sessionStorage.setItem('acode', acode); openRoom(); };
  window.gOpen = code => swap(code);
  window.gBack = () => { if (S && S.parent) swap(S.parent); };
  window.gStart = async code => { try { await api('/api/start', { code }, pin); } catch (e) { const el = $('#aErr'); if (el) el.textContent = e.message; } };
  window.gStartAll = async () => { for (const g of (S && S.groups) || []) await gStart(g.code); };
  window.gUngroup = async () => { try { await A('/api/ungroup'); } catch (e) { const el = $('#aErr'); if (el) el.textContent = e.message; } };
})();
