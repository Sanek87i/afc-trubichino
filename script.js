const menuToggle=document.getElementById("menuToggle"),mainNav=document.getElementById("mainNav");
if(menuToggle&&mainNav){menuToggle.addEventListener("click",()=>{const open=mainNav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));menuToggle.textContent=open?"×":"☰"});mainNav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{mainNav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");menuToggle.textContent="☰"}))}
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
const DATA=window.AFC_DATA||{matches:[],rosters:{},seasonLabels:{}};
const LEGACY_PLAYER_PHOTOS={
 "Белецкий Семен":"beletskiy.png",
 "Васильев Иван":"vasilyev-i.png",
 "Васильев Максим":"vasilyev-m.png",
 "Власенко Александр":"vlasenko.png",
 "Габдулисламов Дмитрий":"gabdulislamov.png",
 "Гришин Ярослав":"grishin.png",
 "Дерябин Артем":"deryabin.png",
 "Евсеев Марк":"evseev.png",
 "Журавлев Матвей":"zhuravlev.png",
 "Иванов Дмитрий":"ivanov-d.png",
 "Иванов Евгений":"ivanov-e.png",
 "Камчатный Евгений":"kamchatny.png",
 "Киселев Владимир":"kiselev.png",
 "Клушин Алексей":"klushin.png",
 "Леонов Николай":"leonov.png",
 "Нестеренко Егор":"nesterenko.png",
 "Орешкин Леонид":"oreshkin.png",
 "Палмер Максим":"palmer.png",
 "Соловьев Александр":"solovyov.png",
 "Стариков Алексей":"starikov.png",
 "Стругалев Владислав":"strugalev.png",
 "Танков Сергей":"tankov.png",
 "Тараненко Алексей":"taranenko.png",
 "Торопин Максим":"toropin.png",
 "Черенков Андрей":"cherenkov.png"
};
const label=s=>DATA.seasonLabels[s]||s;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const slug=s=>encodeURIComponent(s);
const allPlayers=()=>{const set=new Set();Object.values(DATA.rosters).forEach(groups=>groups.forEach(([_,ps])=>ps.forEach(([n])=>set.add(n))));DATA.matches.forEach(m=>[...m.goals,...m.assists].forEach(x=>set.add(x.player)));(DATA.vnRoster||[]).forEach(p=>set.add(p.name));return [...set].sort((a,b)=>a.localeCompare(b,"ru"))};
const statsFor=(player,season)=>{
 let goals=0,assists=0,played=[];
 const addMatch=m=>{
  const g=(m.goals||[]).find(x=>x.player===player),a=(m.assists||[]).find(x=>x.player===player);
  const roster=m.roster||m.lineup||m.players||[];
  const listed=Array.isArray(roster)&&roster.some(entry=>typeof entry==="string"?entry===player:(entry?.name||entry?.player)===player);
  if(!listed&&!g&&!a)return;
  goals+=g?.count||0;assists+=a?.count||0;
  played.push({match:m,goals:g?.count||0,assists:a?.count||0});
 };
 (DATA.matches||[]).filter(m=>!season||m.season===season).forEach(addMatch);
 (DATA.vnMatches||[]).filter(m=>!season||season==="vn-26-27").forEach(addMatch);
 played.sort((a,b)=>matchDateSortValue(b.match)-matchDateSortValue(a.match));
 return {goals,assists,played};
};
const matchHref=m=>`match.html?id=${encodeURIComponent(m.id)}`;

const TEAM_LOGOS = {
 "ФК Сапфир":"sapfir",
 "FC SAPFIR":"sapfir",
 "ФК «Сапфир»":"sapfir",
 "МФК Компакт":"kompakt",
 "ЛФК Компакт":"kompakt",
 "ФК «Компакт»":"kompakt",
 "ФК Титан":"titan",
 "ФК Коровникова":"korovnikova",
 "ФК Волховский":"volhovskiy",
 "MFC Night Knights":"night-knights",
 "НН":"night-knights",
 "ФК Банка":"banka",
 "FC Drive":"drive",
 "ДТТ":"dtt",
 "ФК Щусева":"shchuseva",
 "MFC Арион":"arion",
 "МФК «Арион»":"arion",
 "ФК Гальзбург":"galzburg",
 "ФК Холмград":"holmgrad",
 "ЛФК Норд":"nord",
 "МФК Проектстрой":"proekstroy",
 "Атлет Х":"atlet-x",
 "Волховский Original":"volhovskiy",
 "NEW TEAM":"newteam"
};
const TEAM_SHORT = {
 "ФК Сапфир":"С",
 "FC SAPFIR":"С",
 "ФК «Сапфир»":"С",
 "МФК Компакт":"К",
 "ЛФК Компакт":"К",
 "ФК «Компакт»":"К",
 "ФК Титан":"Т",
 "ФК Коровникова":"К",
 "ФК Волховский":"В",
 "MFC Night Knights":"NN",
 "НН":"НН",
 "ФК Банка":"Б",
 "FC Drive":"D",
 "ДТТ":"ДТТ",
 "ФК Щусева":"Щ",
 "MFC Арион":"А",
 "МФК «Арион»":"А",
 "ФК Гальзбург":"Г",
 "ФК Холмград":"Х",
 "ЛФК Норд":"Н",
 "МФК Проектстрой":"ПР",
 "Атлет Х":"АХ",
 "Волховский Original":"ВО"
};
function teamBadge(team){
 if(team.includes("Трубичино")) return `<span class="team-badge club-badge"><img src="assets/club-crest.webp" alt="Эмблема АФК «Трубичино»"></span>`;
 const logo=TEAM_LOGOS[team];
 const short=TEAM_SHORT[team]||team.slice(0,2).toUpperCase();
 return `<span class="team-badge opponent-badge"><span class="team-badge-fallback">${esc(short)}</span>${logo?`<img src="assets/opponents/${logo}.png" alt="Эмблема ${esc(team)}" onload="this.previousElementSibling.hidden=true" onerror="this.remove()">`:""}</span>`;
}


function futsalAge(dateText){
 const [day,month,year]=dateText.split(".").map(Number);
 const today=new Date();let age=today.getFullYear()-year;
 if(today.getMonth()+1<month||(today.getMonth()+1===month&&today.getDate()<day))age--;
 return age;
}
function renderFutsalRoster(target){
  console.log("Футзальный состав вызван", DATA.vnRoster);
const players=DATA.vnRoster||[];
console.log("Количество игроков ВН:", players.length);
console.log("Данные игроков:", players);
 if(!players.length){target.innerHTML='<div class="season-archive-empty"><h3>Состав не найден</h3></div>';return}
 const order=[
  {position:"Вратарь",label:"Вратари"},
  {position:"Защитник",label:"Защитники"},
  {position:"Полузащитник",label:"Полузащитники"},
  {position:"Универсальный",label:"Универсальный"},
  {position:"Нападающий",label:"Нападающие"}
 ];
 const groups=order.map(group=>({
  position:group.label,
  players:players.filter(p=>p.position===group.position)
 })).filter(group=>group.players.length);
 let html=`<section class="vn-team-hero" aria-label="Командная фотография АФК Трубичино"><img src="assets/team/vn-26-27-team.jpg" alt="Командная фотография АФК «Трубичино» — сезон 2026/27" loading="eager" onerror="this.closest('.vn-team-hero').hidden=true"></section><div class="vn-roster-intro"><div><span class="vn-roster-kicker">СЕЗОН 2026/27 · ФУТЗАЛ 5×5</span></div><span class="vn-roster-count">${players.length} ИГРОКОВ</span></div>`;
 groups.forEach(group=>{
  html+=`<section class="vn-roster-group"><div class="vn-group-heading"><h4>${esc(group.position)}</h4><span>${group.players.length} ИГРОКОВ</span></div><div class="vn-player-grid">`;
  group.players.forEach(p=>{
   const playerStats=statsFor(p.name,"vn-26-27");
   html+=`<a class="vn-player-card vn-player-card-link" href="player.html?name=${slug(p.name)}&season=vn-26-27"><div class="vn-player-visual">
    <div class="vn-player-silhouette" aria-hidden="true"><svg viewBox="0 0 180 220" role="presentation"><circle cx="90" cy="49" r="31"/><path d="M35 210c2-50 17-83 40-94 5-3 10-5 15-5s10 2 15 5c23 11 38 44 40 94z"/></svg></div>
    <img class="vn-player-photo" src="./${esc(vnPhotoPath(p.photo)||"assets/players/vn-26-27/")}" alt="${esc(p.name)}" loading="eager">
    <span class="vn-player-number">${p.number??"—"}</span>${p.captain?'<span class="vn-captain-tag">КАПИТАН</span>':''}
   </div><div class="vn-player-info"><span class="vn-player-position">${esc(p.position)}</span><h5>${esc(p.name)}</h5>
    <div class="vn-player-birth"><span>ДАТА РОЖДЕНИЯ</span><b>${esc(p.birthdate)}</b></div>
    <div class="vn-player-age"><span>ВОЗРАСТ</span><b>${futsalAge(p.birthdate)} ЛЕТ</b></div>
    <div class="vn-player-appearances"><span>МАТЧИ</span><b>${playerStats.played.length}</b></div>
   </div></a>`;
  });
  html+='</div></section>';
 });
 target.innerHTML = html;
 console.log("HTML футзального состава:", html);
console.log("Контейнер:", target);
 target.querySelectorAll(".vn-player-photo").forEach(img=>{
  const show=()=>{img.classList.add("is-loaded");const s=img.parentElement.querySelector(".vn-player-silhouette");if(s)s.hidden=true;};
  const fallback=()=>{img.classList.remove("is-loaded");img.hidden=true;const s=img.parentElement.querySelector(".vn-player-silhouette");if(s)s.hidden=false;};
  img.addEventListener("load",show,{once:true});img.addEventListener("error",fallback,{once:true});
  if(img.complete){if(img.naturalWidth>0)show();else fallback();}
 });
}
function renderRoster(season){
 const target=document.getElementById("squadSeasonContent");if(!target)return;
 if(season==="vn-26-27"){renderFutsalRoster(target);return}
 const groups=DATA.rosters[season];if(!groups){target.innerHTML='<p>Состав не найден.</p>';return}
 let html=`<div class="vn-roster-intro"><div><span class="vn-roster-kicker">${esc(label(season))}</span></div><span class="vn-roster-count">${new Set(groups.flatMap(g=>g[1].map(p=>p[0]))).size} ИГРОКОВ</span></div>`;
 groups.forEach(([group,players])=>{html+=`<section class="roster-group"><div class="roster-group-heading"><h3>${esc(group)}</h3><span>${players.length} ИГРОКОВ</span></div><div class="roster-grid">`;
 players.forEach(([name,num])=>{
  const candidates=playerPhotoCandidates(name,season),initials=name.split(" ").map(x=>x[0]).slice(0,2).join("");
  html+=`<a class="roster-card roster-card-link" href="player.html?name=${slug(name)}&season=${season}"><div class="roster-player-photo-wrap">${candidates.length?`<img class="roster-player-photo" src="${esc(candidates[0])}" data-photo-candidates='${esc(JSON.stringify(candidates))}' data-photo-index="0" alt="${esc(name)}" loading="lazy" onerror="playerPhotoFallback(this)">`:''}<span class="roster-player-photo-fallback" ${candidates.length?'hidden':''}>${esc(initials)}</span></div><div class="roster-player"><div class="roster-player-title"><span class="roster-player-name">${esc(name)}</span>${name==="Смирнов Александр"?'<span class="roster-captain-tag">КАПИТАН</span>':''}<span class="roster-number">${num?"#"+esc(num):"—"}</span></div><span class="roster-player-position">${esc(group)}</span></div></a>`
 });
  html+="</div></section>"});
 target.innerHTML=html;
}
function vnPhotoPath(photo){
 if(!photo)return null;
 const path=String(photo).replace(/^\.\//,"");
 // В данных допускается как короткое имя файла (ilin.png),
 // так и уже готовый путь (assets/players/vn-26-27/ilin.png).
 return path.startsWith("assets/")?path:`assets/players/vn-26-27/${path}`;
}
function playerPhotoCandidates(name,season=null,profile=false){
 const legacy=LEGACY_PLAYER_PHOTOS[name];
 const vn=(DATA.vnRoster||[]).find(p=>p.name===name);
 const candidates=[];
 const add=path=>{if(path&&!candidates.includes(path))candidates.push(path)};
 const currentVnPhoto=vnPhotoPath(vn&&vn.photo);
 if(profile){
  // В профиле приоритет у самого нового фото ВН 26–27.
  add(currentVnPhoto);
  if(legacy)add(`assets/players/historical/${legacy}`);
  if(legacy)add(`assets/players/${legacy}`);
 }else if(season==="vn-26-27"){
  // Для ВН 26–27 отдельное фото; историческое используется как запасное.
  add(currentVnPhoto);
  if(legacy)add(`assets/players/historical/${legacy}`);
  if(legacy)add(`assets/players/${legacy}`);
 }else{
  // Одно историческое фото используется во всех сезонах до ВН 26–27.
  if(legacy)add(`assets/players/historical/${legacy}`);
  if(legacy)add(`assets/players/${legacy}`);
  add(currentVnPhoto);
 }
 return candidates;
}
function getPlayerPhoto(name,season=null){return playerPhotoCandidates(name,season)[0]||null}
function playerPhotoFallback(img){
 try{
  const candidates=JSON.parse(img.dataset.photoCandidates||"[]");
  const next=Number(img.dataset.photoIndex||0)+1;
  if(next<candidates.length){img.dataset.photoIndex=String(next);img.src=candidates[next];return}
 }catch(error){}
 img.hidden=true;
 const fallback=img.parentElement&&img.parentElement.querySelector(".protocol-player-fallback, .roster-player-photo-fallback, .statistics-player-initials");
 if(fallback)fallback.hidden=false;
}
function playerPhotoMarkup(name,season=null,extraClass=""){
 const candidates=playerPhotoCandidates(name,season);
 const initials=name.split(" ").map(part=>part[0]).slice(0,2).join("");
 if(!candidates.length)return `<span class="protocol-player-fallback">${esc(initials)}</span>`;
 return `<span class="protocol-player-photo-wrap"><img class="protocol-player-photo ${extraClass}" src="${esc(candidates[0])}" data-photo-candidates='${esc(JSON.stringify(candidates))}' data-photo-index="0" alt="${esc(name)}" loading="lazy" onerror="playerPhotoFallback(this)"><span class="protocol-player-fallback" hidden>${esc(initials)}</span></span>`;
}
function renderStatisticsPage(){
 const target=document.getElementById("statisticsContent");if(!target)return;
 const seasons=[...Object.keys(DATA.rosters),"vn-26-27"];
 const seasonDateRanges={
  "afc-1":"11 ноября 2023 г. — 19 ноября 2023 г.",
  "afc-2":"14 апреля 2024 г. — 12 мая 2024 г.",
  "afc-3":"28 сентября 2024 г. — 26 октября 2024 г.",
  "afc-4":"19 апреля 2025 г. — 3 мая 2025 г.",
  "afc-5":"27 сентября 2025 г. — 5 октября 2025 г.",
  "x-liga":"4 апреля 2026 г. — 19 апреля 2026 г.",
  "x-liga-2":"3 октября 2026 г. — 18 октября 2026 г.",
  "vn-26-27":"7 ноября 2026 г. — настоящее время"
 };
 const seasonButtons=[{value:"all",label:"За всю историю"},...seasons.map(value=>({value,label:label(value)}))];
 let activeSeason=new URLSearchParams(location.search).get("season")||"all";
 if(activeSeason!=="all"&&!seasons.includes(activeSeason))activeSeason="all";
 let sortKey="goals",sortDirection="desc";
 target.innerHTML=`<div class="statistics-toolbar"><div class="statistics-filter-label">ПЕРИОД СТАТИСТИКИ</div><div class="statistics-season-tabs" role="group" aria-label="Выбор периода">${seasonButtons.map(b=>`<button type="button" class="statistics-season-tab${b.value===activeSeason?' active':''}" data-stat-season="${b.value}" aria-pressed="${b.value===activeSeason}">${esc(b.label)}</button>`).join("")}</div></div><div class="statistics-table-heading"><div><span class="statistics-kicker">БОМБАРДИРЫ АФК «ТРУБИЧИНО»</span><div class="statistics-title-line"><h2 id="statisticsTitle">${activeSeason==="all"?"За всю историю":esc(label(activeSeason))}</h2><span class="statistics-season-dates" id="statisticsSeasonDates">${activeSeason==="all"?"":esc(seasonDateRanges[activeSeason]||"")}</span></div></div><span class="statistics-player-count" id="statisticsPlayerCount"></span></div><div class="stats-table-wrap statistics-table-wrap"><table class="player-stats-table statistics-table"><thead><tr><th scope="col" class="rank-column">Место</th><th scope="col">Игрок</th><th scope="col" aria-sort="descending"><button type="button" class="stats-sort" data-stat-sort="goals">Голы <span class="sort-indicator">↓</span></button></th><th scope="col" aria-sort="none"><button type="button" class="stats-sort" data-stat-sort="assists">Ассисты <span class="sort-indicator">↕</span></button></th></tr></thead><tbody id="statisticsRows"></tbody></table></div>`;
 const rowsTarget=target.querySelector("#statisticsRows");
 const title=target.querySelector("#statisticsTitle");
 const count=target.querySelector("#statisticsPlayerCount");
 const dates=target.querySelector("#statisticsSeasonDates");
 const renderRows=()=>{
  let names;
  if(activeSeason==="all") names=allPlayers();
  else if(activeSeason==="vn-26-27") names=(DATA.vnRoster||[]).map(p=>p.name);
  else names=[...new Set((DATA.rosters[activeSeason]||[]).flatMap(group=>group[1].map(player=>player[0])))];
  const rows=names.map(name=>{const st=statsFor(name,activeSeason==="all"?null:activeSeason);return {name,goals:st.goals,assists:st.assists}});
  const compare=(a,b)=>{
   const primary=a[sortKey]-b[sortKey];
   if(primary!==0)return sortDirection==="desc"?-primary:primary;
   const secondaryKey=sortKey==="goals"?"assists":"goals";
   const secondary=b[secondaryKey]-a[secondaryKey];
   return secondary||a.name.localeCompare(b.name,"ru");
  };
  rows.sort(compare);
  let previous=null,place=0;
  const html=rows.map((row,index)=>{
   if(!previous||row.goals!==previous.goals||row.assists!==previous.assists)place=index+1;
   previous=row;
   const photoCandidates=playerPhotoCandidates(row.name,activeSeason==="all"?null:activeSeason);
   const initials=row.name.split(" ").map(part=>part[0]).slice(0,2).join("");
   const photoHtml=photoCandidates.length?`<img src="${esc(photoCandidates[0])}" data-photo-candidates='${esc(JSON.stringify(photoCandidates))}' data-photo-index="0" alt="" loading="lazy" onerror="playerPhotoFallback(this)"><span class="statistics-player-initials" hidden>${esc(initials)}</span>`:`<span class="statistics-player-initials">${esc(initials)}</span>`;
   return `<tr><td class="statistics-rank">${place}</td><td><a class="statistics-player-link" href="player.html?name=${slug(row.name)}"><span class="statistics-player-photo">${photoHtml}</span><span>${esc(row.name)}</span></a></td><td>${row.goals}</td><td>${row.assists}</td></tr>`;
  }).join("");
  rowsTarget.innerHTML=html||'<tr><td colspan="4">Статистика пока не добавлена.</td></tr>';
  title.textContent=activeSeason==="all"?"За всю историю":label(activeSeason);
  dates.textContent=activeSeason==="all"?"":(seasonDateRanges[activeSeason]||"");
  count.textContent=`${rows.length} ИГРОКОВ`;
 };
 const updateSortIndicators=()=>target.querySelectorAll("[data-stat-sort]").forEach(button=>{
  const active=button.dataset.statSort===sortKey;
  button.querySelector(".sort-indicator").textContent=active?(sortDirection==="desc"?"↓":"↑"):"↕";
  button.closest("th").setAttribute("aria-sort",active?(sortDirection==="desc"?"descending":"ascending"):"none");
 });
 target.querySelectorAll("[data-stat-season]").forEach(button=>button.addEventListener("click",()=>{
  activeSeason=button.dataset.statSeason;
  target.querySelectorAll("[data-stat-season]").forEach(other=>{const active=other===button;other.classList.toggle("active",active);other.setAttribute("aria-pressed",String(active));});
  const url=new URL(location.href);if(activeSeason==="all")url.searchParams.delete("season");else url.searchParams.set("season",activeSeason);history.replaceState({},"",url);
  renderRows();
 }));
 target.querySelectorAll("[data-stat-sort]").forEach(button=>button.addEventListener("click",()=>{
  if(sortKey===button.dataset.statSort)sortDirection=sortDirection==="desc"?"asc":"desc";
  else{sortKey=button.dataset.statSort;sortDirection="desc";}
  updateSortIndicators();renderRows();
 }));
 updateSortIndicators();renderRows();
}

function shootoutInfo(m){
 const note=m.note||"";const match=note.match(/(?:серия пенальти|пенальти|буллиталити)[^0-9]*(\d+)\s*[:：-]\s*(\d+)/i);
 if(!match)return null;
 const type=/буллиталити/i.test(note)?"булл.":"пен.";
 const [h,a]=m.score.split(":");const clubHome=m.home.includes("Трубичино");
 const clubWon=clubHome?Number(match[1])>Number(match[2]):Number(match[2])>Number(match[1]);
 return {score:`${match[1]}:${match[2]}`,type,clubWon,label:clubWon?`ПОБЕДА ПО ${type==="пен."?"ПЕНАЛЬТИ":"БУЛЛИТАЛИТИ"} АФК «ТРУБИЧИНО»`:`ПОРАЖЕНИЕ ПО ${type==="пен."?"ПЕНАЛЬТИ":"БУЛЛИТАЛИТИ"}`};
}
function tournamentLogo(team, extraClass=""){
 const club=team.includes("Трубичино");
 const logo=club?null:TEAM_LOGOS[team];
 const src=club?"assets/club-crest.webp":(logo?`assets/opponents/${logo}.png`:null);
 const short=TEAM_SHORT[team]||team.replace(/^ФК |^МФК |^ЛФК |^MFC /i,"").slice(0,2).toUpperCase();
 return `<span class="tournament-team-badge ${extraClass}"><span class="tournament-team-fallback">${esc(short)}</span>${src?`<img src="${src}" alt="Эмблема ${esc(team)}" onload="this.previousElementSibling.hidden=true" onerror="this.style.display='none'">`:''}</span>`;
}
function tournamentTeam(team){return `<span class="tournament-team">${tournamentLogo(team)}<strong>${esc(team)}</strong></span>`}
function renderStandings(season){
 const data=(window.AFC_TOURNAMENTS||{})[season];
 if(!data||!data.standings?.length)return '<div class="tournament-empty">Турнирная таблица для этого сезона пока не добавлена.</div>';
 return data.standings.map(group=>`<section class="tournament-table-card"><h3>${esc(group.title)}</h3><div class="tournament-table-scroll"><table class="tournament-table"><thead><tr>${group.columns.map(c=>`<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${group.rows.map(row=>`<tr>${row.map((cell,i)=>`<td>${i===1?tournamentTeam(cell):esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>`).join('');
}
function renderBracket(season){
 const data=(window.AFC_TOURNAMENTS||{})[season];
 if(!data||!data.bracket?.length)return '<div class="tournament-empty">Сетка плей-офф для этого сезона пока не добавлена.</div>';
 const rounds=data.bracket.map(round=>`<section class="bracket-round"><h3>${esc(round.round)}</h3><div class="bracket-round-matches">${round.matches.map(m=>{
   const parts=String(m.score||"—").split(":");
   const homeScore=parts.length===2?parts[0]:"—", awayScore=parts.length===2?parts[1]:"—";
   const body=`<div class="bracket-match-inner"><div class="bracket-team-row">${tournamentTeam(m.home)}<b class="bracket-score">${esc(homeScore)}</b></div><div class="bracket-team-row">${tournamentTeam(m.away)}<b class="bracket-score">${esc(awayScore)}</b></div>${m.oldScore?`<div class="bracket-old-score">Первоначальный счёт: <s>${esc(m.oldScore)}</s></div>`:''}${m.extra?`<div class="bracket-extra">${esc(m.extra)}</div>`:''}</div>`;
   return m.matchId?`<a class="bracket-match linked-match" href="${matchHref(DATA.matches.find(x=>x.id===m.matchId)||{id:m.matchId})}" aria-label="Открыть протокол матча ${esc(m.home)} — ${esc(m.away)}">${body}<span class="bracket-open-hint">Открыть протокол ↗</span></a>`:`<div class="bracket-match">${body}</div>`;
 }).join('')}</div></section>`).join('');
 const champion=data.champion?`<section class="bracket-champion"><div class="champion-kicker">${esc(data.champion.title||"ЧЕМПИОН ТУРНИРА")}</div>${tournamentLogo(data.champion.team,"champion-logo")}<strong>${esc(data.champion.team)}</strong><span class="champion-caption">ПОБЕДИТЕЛЬ ТУРНИРА</span></section>`:"";
 return `<div class="playoff-bracket">${rounds}${champion}</div>`;
}
function renderMatches(season){
 const target=document.getElementById("seasonContent");if(!target)return;
 const renderCard=m=>{
  const stadium=stadiumForSeason(m.season,m);
  const bg=stadium.image?` style="--match-bg-image:url('${esc(stadium.image)}')"`:"";
  if(m.upcoming){
   return `<a class="match-card archive-match-card has-stadium-bg upcoming-match-card" href="${matchHref(m)}"${bg}><div class="match-meta"><span>${esc(label(m.season))} · ${esc(m.round||"")}</span><span>${esc(m.date||"")}${m.year?", "+m.year:""} · ${esc(m.time||"")}</span></div><div class="score-row"><div class="team-side">${teamBadge(m.home)}<strong>${esc(m.home)}</strong></div><div class="score-wrap"><div class="score"><b>VS</b></div><small class="shootout-score">ПРЕДСТОЯЩИЙ МАТЧ</small></div><div class="team-side opponent">${teamBadge(m.away)}<strong>${esc(m.away)}</strong></div></div><div class="match-footer"><span class="draw-dot"></span>СЛЕДУЮЩИЙ МАТЧ <span class="match-number">${esc(m.time||"")}</span></div></a>`;
  }
  const [h,a]=(m.score||"0:0").split(":");
  const home=m.home.includes("Трубичино"),win=home?+h>+a:+a>+h,draw=+h===+a,series=draw?shootoutInfo(m):null;
  const outcome=series?series.label:draw?"НИЧЬЯ":win?"ПОБЕДА АФК «ТРУБИЧИНО»":"ПОРАЖЕНИЕ";
  const dot=series?(series.clubWon?"shootout-win-dot":"shootout-loss-dot"):draw?"draw-dot":win?"win-dot":"loss-dot";
  return `<a class="match-card archive-match-card has-stadium-bg" href="${matchHref(m)}"${bg}><div class="match-meta"><span>${esc(label(m.season))} · ${esc(m.round)}</span><span>${esc(m.date)}${m.year?", "+m.year:""} · ${esc(m.time||"")}</span></div><div class="score-row"><div class="team-side">${teamBadge(m.home)}<strong>${esc(m.home)}</strong></div><div class="score-wrap"><div class="score"><b>${esc(h)}</b><i>:</i><b>${esc(a)}</b></div>${series?`<small class="shootout-score">${esc(series.score)} (${series.type})</small>`:""}</div><div class="team-side opponent">${teamBadge(m.away)}<strong>${esc(m.away)}</strong></div></div><div class="match-footer"><span class="${dot}"></span>${outcome}<span class="match-number">${esc(m.time||"")}</span></div></a>`;
 };
 const list=season==="vn-26-27"?(DATA.vnMatches||[]):(DATA.matches||[]).filter(m=>m.season===season);
 const matchCards=list.length?`<div class="match-grid archive-match-grid">${list.map(renderCard).join("")}</div>`:`<div class="season-archive-empty"><p>Матчи этого сезона не найдены.</p></div>`;
 const hasBracket=season!=="vn-26-27";
 target.innerHTML=`<div class="tournament-tabs" role="tablist" aria-label="Разделы сезона"><button type="button" class="tournament-tab active" role="tab" aria-selected="true" data-tournament-tab="matches">Матчи</button><button type="button" class="tournament-tab" role="tab" aria-selected="false" data-tournament-tab="table">Таблица</button>${hasBracket?'<button type="button" class="tournament-tab" role="tab" aria-selected="false" data-tournament-tab="bracket">Сетка</button>':""}</div><div class="tournament-panel" role="tabpanel" data-tournament-panel="matches">${matchCards}</div><div class="tournament-panel" role="tabpanel" data-tournament-panel="table" hidden>${renderStandings(season)}</div>${hasBracket?`<div class="tournament-panel" role="tabpanel" data-tournament-panel="bracket" hidden>${renderBracket(season)}</div>`:""}`;
 const tabs=[...target.querySelectorAll('[data-tournament-tab]')],panels=[...target.querySelectorAll('[data-tournament-panel]')];
 tabs.forEach(tab=>tab.addEventListener("click",()=>{tabs.forEach(t=>{const active=t===tab;t.classList.toggle("active",active);t.setAttribute("aria-selected",String(active))});panels.forEach(panel=>panel.hidden=panel.dataset.tournamentPanel!==tab.dataset.tournamentTab)}));
}
function stadiumForSeason(season,match){
if(season==="vn-26-27")return {
 name:match?.stadiumName||"ФСК «Вересова»",
 image:match?.stadiumImage||"assets/stadiums/veresova.webp",
 className:"stadium-unknown"
};
 return ["afc-1","afc-2","afc-3","afc-4"].includes(season)
  ? {name:"Стадион «Квант»",image:"assets/stadiums/kvant.webp",className:"stadium-kvant"}
  : {name:"Стадион «Ивушки»",image:"assets/stadiums/ivushki.webp",className:"stadium-ivushki"};
}
function allClubMatches(){
 return [...(DATA.matches||[]),...(DATA.vnMatches||[])];
}
function opponentForMatch(match){
 if((match.home||"").includes("Трубичино"))return match.away;
 if((match.away||"").includes("Трубичино"))return match.home;
 return "";
}
function matchDateSortValue(match){
 const months={"января":0,"февраля":1,"марта":2,"апреля":3,"мая":4,"июня":5,"июля":6,"августа":7,"сентября":8,"октября":9,"ноября":10,"декабря":11};
 const raw=String(match.date||"").trim();
 let date=null;
 let m=raw.match(/(\d{1,2})\s+([а-яё]+)(?:\s*,?\s*(\d{4}))?/i);
 if(m && months[m[2].toLowerCase()]!==undefined){
  const year=Number(match.year||m[3]||2000);
  date=new Date(year,months[m[2].toLowerCase()],Number(m[1]));
 }else{
  m=raw.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if(m)date=new Date(Number(m[1]),Number(m[2])-1,Number(m[3]));
  else{
   m=raw.match(/^(\d{1,2})[.\/](\d{1,2})[.\/](\d{4})$/);
   if(m)date=new Date(Number(m[3]),Number(m[2])-1,Number(m[1]));
  }
 }
 if(!date || Number.isNaN(date.getTime()))return 0;
 const time=String(match.time||"").match(/(\d{1,2}):(\d{2})/);
 if(time)date.setHours(Number(time[1]),Number(time[2]),0,0);
 return date.getTime();
}
function renderHeadToHead(currentMatch){
 const opponent=opponentForMatch(currentMatch);
 if(!opponent)return "";
 const opponentKey=name=>(name||"").toLocaleLowerCase("ru-RU").replace(/[«»"\']/g,"").replace(/^(фк|мфк|лфк|mfc)\s+/i,"").replace(/\s+/g," ").trim();
 const key=opponentKey(opponent);
 const games=allClubMatches().filter(match=>opponentKey(opponentForMatch(match))===key)
  .sort((a,b)=>matchDateSortValue(b)-matchDateSortValue(a));
 if(!games.length)return "";
 const cards=games.map(match=>{
  const stadium=stadiumForSeason(match.season,match);
  const bg=stadium.image?` style="--match-bg-image:url('${esc(stadium.image)}')"`:"";
  const score=match.upcoming?"VS":esc(match.score||"—");
  return `<a class="head-to-head-card has-stadium-bg${match.id===currentMatch.id?" current-head-to-head":""}" href="${matchHref(match)}"${bg}><span class="head-to-head-meta">${esc(label(match.season))} · ${esc(match.date||"")}${match.year?", "+match.year:""} · ${esc(match.round||"")}</span><span class="head-to-head-score"><span>${teamBadge(match.home)}</span><b>${score}</b><span>${teamBadge(match.away)}</span></span><span class="head-to-head-teams"><span>${esc(match.home)}</span><span>${esc(match.away)}</span></span></a>`;
 }).join("");
 return `<section class="head-to-head-section"><div class="head-to-head-heading"><div class="eyebrow">ИСТОРИЯ ПРОТИВОСТОЯНИЯ</div><h2>АФК «ТРУБИЧИНО» — ${esc(opponent)}</h2><p>${games.length} ${games.length===1?"МАТЧ":games.length<5?"МАТЧА":"МАТЧЕЙ"} В ИСТОРИИ ВСТРЕЧ</p></div><div class="head-to-head-grid">${cards}</div></section>`;
}
function playerNumberForSeason(name,season){
 const groups=DATA.rosters?.[season]||[];
 for(const group of groups){
  const found=(group[1]||[]).find(player=>player[0]===name);
  if(found)return found[1]??"—";
 }
 if(season==="vn-26-27"){
  const player=(DATA.vnRoster||[]).find(item=>item.name===name);
  return player?.number??"—";
 }
 return "—";
}
function renderMatchPage(){
 const target=document.getElementById("matchDetail");if(!target)return;const id=new URLSearchParams(location.search).get("id"),m=DATA.matches.find(x=>x.id===id)||(DATA.vnMatches||[]).find(x=>x.id===id);
 if(!m){target.innerHTML='<div class="season-archive-empty"><h2>Матч не найден</h2><a href="matches.html">Вернуться к матчам</a></div>';return}
 if(m.upcoming){const stadium=stadiumForSeason(m.season,m);const stadiumStyle=stadium.image?`--stadium-image:url(&quot;${esc(stadium.image)}&quot;)`:"--stadium-image:none";target.innerHTML=`<div class="match-detail-top"><a class="arrow-link" href="matches.html?season=${m.season}">← К архиву матчей</a><span>${esc(label(m.season))} · ${esc(m.round)}</span></div><div class="match-detail-score upcoming-detail-score stadium-unknown" style="${stadiumStyle}"><p>${esc(m.date)}${m.year?", "+m.year:""} · ${esc(m.time)}</p><div class="match-stadium">${esc(stadium.name)}</div><div class="detail-score-line"><div class="detail-team detail-team-home">${teamBadge(m.home)}<strong>${esc(m.home)}</strong></div><div class="detail-score-value"><b>VS</b><small>СКОРО</small></div><div class="detail-team detail-team-away">${teamBadge(m.away)}<strong>${esc(m.away)}</strong></div></div><div class="upcoming-detail-note">Следующий матч чемпионата. Время готовиться к новому вызову!</div></div>${m.videoUrl?`<a class="match-video-link" href="${esc(m.videoUrl)}" target="_blank" rel="noopener">▶ Посмотреть видеообзор</a>`:""}`;return}
 const [h,a]=m.score.split(":");
const series=shootoutInfo(m);
const ownGoals=Number(m.ownGoals||0);
let visibleNote=m.note||"";
if(ownGoals)visibleNote=visibleNote.replace(/Автоголы?[^.;]*(?:[.;]\s*)?/ig,"");
if(series)visibleNote=visibleNote.replace(/(?:послематчевая серия пенальти|буллиталити)[^.;]*(?:[.;]\s*)?/ig,"");
visibleNote=visibleNote.trim();

if (/побед|поражен|ничь/i.test(visibleNote)) {
    visibleNote = "";
}
 const stadium=stadiumForSeason(m.season,m);
 const video=m.videoSrc?`<div class="match-video"><h2>ВИДЕООБЗОР МАТЧА</h2><div class="match-video-stage"><video class="match-video-element" controls preload="metadata" playsinline webkit-playsinline poster="${esc(m.videoPoster||stadium.image)}"><source src="${esc(m.videoSrc)}" type="video/mp4">Ваш браузер не поддерживает воспроизведение видео.</video><button class="video-fullscreen-button" type="button" aria-label="Открыть видео на весь экран" title="На весь экран">⛶ <span>На весь экран</span></button></div></div>`:m.videoUrl?`<a class="match-video-link" href="${esc(m.videoUrl)}" target="_blank" rel="noopener">▶ Посмотреть видеообзор</a>`:"";
 const vn=m.season==="vn-26-27";
 const players=vn?[...new Set(m.roster||[])]:[...new Set([...(m.goals||[]).map(x=>x.player),...(m.assists||[]).map(x=>x.player)])];
 const playerRows=players.map(player=>{
  const g=(m.goals||[]).find(x=>x.player===player),as=(m.assists||[]).find(x=>x.player===player);
  const actions=[g?`⚽️ ×${g.count}`:"",as?`🅰️ ×${as.count}`:""].filter(Boolean).join(" · ");
  const number=playerNumberForSeason(player,m.season);
  return `<li class="protocol-player-row"><a class="protocol-player-link" href="player.html?name=${slug(player)}"><span class="protocol-player-portrait">${playerPhotoMarkup(player,m.season)}</span><span class="protocol-player-info"><strong>${esc(player)}</strong><small>№${esc(number)}${m.rosterRoles?.[player]?` · ${m.rosterRoles[player]==="В"?"ВРАТАРЬ":"КАПИТАН"}`:""}</small></span></a><span class="vn-protocol-actions">${actions}</span></li>`;
 }).join("");
 const playersSection=players.length?`<section class="protocol-card vn-match-roster"><h2>${vn?"ЗАЯВКА НА МАТЧ":"АВТОРЫ РЕЗУЛЬТАТИВНЫХ ДЕЙСТВИЙ"}</h2><ul class="protocol-player-list">${playerRows}${ownGoals?`<li class="own-goal-row"><span>Автогол соперника</span><b>×${ownGoals}</b></li>`:""}</ul>${vn?`<p class="vn-protocol-legend">⚽️ — гол &nbsp; · &nbsp; 🅰️ — голевая передача</p>`:""}</section>`:"";
 target.innerHTML=`<div class="match-detail-top"><a class="arrow-link" href="matches.html?season=${m.season}">← К архиву матчей</a><span>${esc(label(m.season))} · ${esc(m.round)}</span></div><div class="match-detail-score ${stadium.className}" style="--stadium-image:${stadium.image?`url('${esc(stadium.image)}')`:'none'}"><p>${esc(m.date)}${m.year?", "+m.year:""} · ${esc(m.time)}</p><div class="match-stadium">${esc(stadium.name)}</div><div class="detail-score-line"><div class="detail-team detail-team-home">${teamBadge(m.home)}<strong>${esc(m.home)}</strong></div><div class="detail-score-value"><b>${esc(h)} : ${esc(a)}</b>${series?`<small class="shootout-score">${esc(series.score)} (${series.type})</small>`:""}</div><div class="detail-team detail-team-away">${teamBadge(m.away)}<strong>${esc(m.away)}</strong></div></div></div>${visibleNote?`<p class="match-note">${esc(visibleNote)}</p>`:""}${video}${playersSection}${(m.shootout||[]).length?`<section class="protocol-card shootout-card"><h2>СЕРИЯ ПОСЛЕМАТЧЕВЫХ УДАРОВ${m.shootoutAttemptsPerTeam?` · ДО ${m.shootoutAttemptsPerTeam} УДАРОВ НА КОМАНДУ`:""}</h2><ol>${(m.shootout||[]).map(x=>`<li>${esc(x)}</li>`).join("")}</ol></section>`:""}${renderHeadToHead(m)}<p class="protocol-footnote">Голы и передачи приведены по предоставленным клубным публикациям. Автоголы не записываются игрокам АФК. Пенальти в серии и буллиталити не входят в статистику голов.</p>`;
 const fullscreenButton=target.querySelector(".video-fullscreen-button"),videoElement=target.querySelector(".match-video-element");
 if(fullscreenButton&&videoElement){fullscreenButton.addEventListener("click",async()=>{try{if(typeof videoElement.webkitEnterFullscreen==="function"){videoElement.webkitEnterFullscreen();return;}if(typeof videoElement.requestFullscreen==="function"){await videoElement.requestFullscreen();}else if(typeof videoElement.webkitRequestFullscreen==="function"){await videoElement.webkitRequestFullscreen();}}catch(error){console.warn("Не удалось открыть видео на весь экран:",error);}})}
}
function renderPlayerPage(){
 const target=document.getElementById("playerDetail");if(!target)return;const name=new URLSearchParams(location.search).get("name");if(!name||!allPlayers().includes(name)){target.innerHTML='<h2>Игрок не найден</h2>';return}
 const seasons=[...Object.keys(DATA.rosters),"vn-26-27"],membership=seasons.filter(s=>s==="vn-26-27"?(DATA.vnRoster||[]).some(p=>p.name===name):DATA.rosters[s].some(g=>g[1].some(p=>p[0]===name)));
 const latestSeason=[...membership].reverse().find(season=>season!=="vn-26-27"||(DATA.vnMatches||[]).some(match=>(match.roster||[]).includes(name)))||membership[membership.length-1];
 const latestVnPlayer=latestSeason==="vn-26-27"?(DATA.vnRoster||[]).find(p=>p.name===name):null;
 const latestLegacyGroup=latestSeason&&latestSeason!=="vn-26-27"?(DATA.rosters[latestSeason]||[]).find(group=>group[1].some(player=>player[0]===name)):null;
 const rawPosition=latestVnPlayer?.position||(latestLegacyGroup?latestLegacyGroup[0]:"не указана");
 const positionInNominative=({
  "Вратари":"Вратарь",
  "Защитники":"Защитник",
  "Полузащитники":"Полузащитник",
  "Нападающие":"Нападающий",
  "Универсалы":"Универсал"
 })[rawPosition]||rawPosition;
 let totalG=0,totalA=0,totalMatches=0;const birthEntries=membership.map(s=>({season:s,date:(s==="vn-26-27"?(DATA.vnRoster||[]).find(p=>p.name===name)?.birthdate:null)||DATA.playerBirthdaysBySeason?.[s]?.[name]||DATA.playerBirthdays?.[name]||"не указана"})).filter(x=>x.date!=="не указана");const uniqueBirthdays=[...new Set(birthEntries.map(x=>x.date))];const birthText=uniqueBirthdays.length===0?"не указана":uniqueBirthdays.length===1?uniqueBirthdays[0]:birthEntries.map(x=>`${label(x.season)}: ${x.date}`).join("; ");
 const vnPlayer=(DATA.vnRoster||[]).find(p=>p.name===name),profilePhotos=playerPhotoCandidates(name,null,true),profileInitials=name.split(" ").map(x=>x[0]).slice(0,2).join("");let html=`<div class="player-profile-head"><div class="player-avatar">${profilePhotos.length?`<img src="${esc(profilePhotos[0])}" data-photo-candidates='${esc(JSON.stringify(profilePhotos))}' data-photo-index="0" alt="Фотография ${esc(name)}" onload="this.nextElementSibling.hidden=true" onerror="playerPhotoFallback(this)">`:""}<span class="protocol-player-fallback" ${profilePhotos.length?"":"hidden"}>${esc(profileInitials)}</span></div><div><div class="eyebrow">ИГРОК АФК «ТРУБИЧИНО»</div><h1>${esc(name)}</h1><p>Дата рождения: <b>${esc(birthText)}</b></p><p>Позиция: <b>${esc(positionInNominative)}</b></p><p>Сезоны в составе: ${membership.map(label).join(", ")||"не указаны"}</p></div></div><section class="season-stats"><h2>СТАТИСТИКА ПО СЕЗОНАМ</h2><div class="stats-table-wrap"><table class="player-stats-table"><thead><tr><th>Сезон</th><th>Голы</th><th>Ассисты</th></tr></thead><tbody>`;
 membership.forEach(s=>{const st=statsFor(name,s);totalG+=st.goals;totalA+=st.assists;totalMatches+=st.played.length;html+=`<tr><td>${esc(label(s))}</td><td>${st.goals}</td><td>${st.assists}</td></tr>`});
 html+=`</tbody><tfoot><tr><th>Всего</th><th>${totalG}</th><th>${totalA}</th></tr></tfoot></table></div></section><section class="season-stats"><h2>МАТЧИ</h2><div class="player-match-list">`;
 let items=[];membership.forEach(s=>statsFor(name,s).played.forEach(x=>items.push(x)));
 items.sort((a,b)=>matchDateSortValue(b.match)-matchDateSortValue(a.match));
 html+=items.length?items.map(x=>{const match=x.match,stadium=stadiumForSeason(match.season,match),bg=stadium.image?` style="--match-bg-image:url('${esc(stadium.image)}')"`:"";return `<a class="player-match-card has-stadium-bg" href="${matchHref(match)}"${bg}><span class="player-match-meta">${esc(label(match.season))} · ${esc(match.date)}${match.year?` ${esc(match.year)}`:""} · ${esc(match.round)}</span><span class="player-match-teams"><span class="player-match-team">${teamBadge(match.home)}<b>${esc(match.home)}</b></span><strong class="player-match-score">${esc(match.score||"—")}</strong><span class="player-match-team away">${teamBadge(match.away)}<b>${esc(match.away)}</b></span></span><small class="player-match-actions">${x.goals?x.goals+" гол(а) ":""}${x.assists?x.assists+" ассист(а)":""}${!x.goals&&!x.assists?"Заявлен на матч":""}</small></a>`}).join(""):'<p>Матчи с подтверждённым участием пока не указаны.</p>';
 target.innerHTML=html+"</div></section>";
}

const seasonTabs = document.querySelectorAll("[data-season]");

if (seasonTabs.length) {
    const format = document.getElementById("seasonFormatNote");

    let activeSeason =
        new URLSearchParams(location.search).get("season") || "vn-26-27";

    if (!document.querySelector(`[data-season="${activeSeason}"]`)) {
        activeSeason = "vn-26-27";
    }

    function selectSeason(season) {
        activeSeason = season;

        // Сохраняем выбранный сезон в адресе страницы
        const url = new URL(location.href);
        url.searchParams.set("season", season);
        history.replaceState({}, "", url);

        seasonTabs.forEach(button => {
            const active = button.dataset.season === season;

            button.classList.toggle("active", active);
            button.setAttribute("aria-pressed", String(active));
        });

        if (format) {
            format.textContent = season === "vn-26-27"
                ? "Формат соревнований: 5×5 · футзал"
                : "Формат соревнований: 7×7 · футбол";
        }

        if (document.getElementById("seasonContent")) {
            renderMatches(season);
        }

        if (document.getElementById("squadSeasonContent")) {
            renderRoster(season);
        }
    }

    seasonTabs.forEach(button => {
        button.addEventListener("click", () => {
            selectSeason(button.dataset.season);
        });
    });

    selectSeason(activeSeason);
}


function renderNextMatchHome(){
 const target=document.getElementById("nextMatchHome");
 if(!target)return;
 const upcoming=[...(DATA.vnMatches||[]),...(DATA.matches||[])].filter(m=>m.upcoming);
 if(!upcoming.length){target.remove();return;}
 const monthIndex={"января":0,"февраля":1,"марта":2,"апреля":3,"мая":4,"июня":5,"июля":6,"августа":7,"сентября":8,"октября":9,"ноября":10,"декабря":11};
 const dateOf=x=>{const match=(x.date||"").match(/^(\d{1,2})\s+([а-яё]+)/i);return match?new Date(Number(x.year)||new Date().getFullYear(),monthIndex[match[2].toLowerCase()]??0,Number(match[1])):new Date(8640000000000000);};
 const m=upcoming.sort((a,b)=>dateOf(a)-dateOf(b))[0];
 const stadium=stadiumForSeason(m.season,m);
const stadiumBg=stadium.image
 ? `style="--home-stadium-image:url('${esc(stadium.image)}')"`
 : "";
 target.innerHTML=`<div class="container next-match-home-inner">
  <div class="next-match-home-heading"><div><div class="eyebrow"><span class="eyebrow-line"></span> БЛИЖАЙШЕЕ СОБЫТИЕ</div><h2>Следующий <em>матч</em></h2></div><span class="next-match-round">${esc(label(m.season))} · ${esc(m.round||"")}</span></div>
  <a class="next-match-home-card has-home-stadium-bg" href="${matchHref(m)}" ${stadiumBg}>
   <div class="next-match-home-meta"><span class="next-match-kicker">СЛЕДУЮЩИЙ МАТЧ</span><span>${esc(m.date||"")}${m.year?", "+m.year:""} · ${esc(m.time||"")}</span></div>
   <div class="next-match-home-teams">
    <div class="next-match-home-team">${teamBadge(m.home)}<strong>${esc(m.home)}</strong></div>
    <div class="next-match-home-vs">VS<small>СКОРО</small></div>
    <div class="next-match-home-team">${teamBadge(m.away)}<strong>${esc(m.away)}</strong></div>
   </div>
   <div class="next-match-home-footer"><span>⌖ ${esc(m.stadiumName||"Место проведения уточняется")}</span><b>ПОДРОБНОСТИ МАТЧА ↗</b></div>
  </a>
 </div>`;
}

renderNextMatchHome();
renderMatchPage();
renderPlayerPage();
renderStatisticsPage();
renderMatchPage();renderPlayerPage();renderStatisticsPage();
document.querySelectorAll('.fact-card[data-bg]').forEach(card => {
    card.style.setProperty(
        '--fact-bg',
        `url("${card.dataset.bg}")`
    );
});
/* Параллакс медведя на странице составов */
(() => {
    const bear = document.getElementById('squadSeasonContent');

    if (!bear) return;

    let ticking = false;

    function updateBearParallax() {
        const rect = bear.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const distance = window.innerHeight / 2 - center;

        const movement = Math.max(-120, Math.min(120, distance * 0.6));

        bear.style.setProperty('--bear-parallax', `${movement}px`);

        ticking = false;
    }

    function requestUpdate() {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(updateBearParallax);
        }
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);

    updateBearParallax();
})();
