import { invoke } from "@tauri-apps/api/core";
import "./style.css";

type Profile = { id:string; name:string; minecraft_version:string; loader:string; description:string; mods_enabled:boolean };
const profiles:Profile[]=[
{id:"vanilla",name:"Vanilla",minecraft_version:"1.21.11",loader:"Vanilla",description:"Чистый Minecraft без клиентских модификаций.",mods_enabled:false},
{id:"visuals-mods",name:"Visuals + Mods",minecraft_version:"1.21.11",loader:"Fabric",description:"Современный HUD, визуальные эффекты и оптимизация.",mods_enabled:true}
];
let selected="visuals-mods";
const app=document.querySelector<HTMLDivElement>("#app")!;
app.innerHTML=`
<div class="backdrop"></div>
<aside class="rail"><div class="brandmark">N</div><button class="railbtn active" data-view="home">⌂</button><button class="railbtn" data-view="visuals">✧</button><button class="railbtn" data-view="profiles">▣</button><button class="railbtn" data-view="settings">⚙</button><div class="railbottom">N</div></aside>
<header><div class="brand">NEXUS</div><nav><button class="tab active" data-view="home">Главная</button><button class="tab" data-view="visuals">Визуалы</button><button class="tab" data-view="profiles">Профили</button></nav><div class="account"><div class="avatar">?</div><div><b id="accountName">Гость</b><small id="accountState">Microsoft аккаунт не подключён</small></div><button id="login">Войти</button></div><div class="windowbtn">—　□　×</div></header>
<main>
<section class="view active" id="home">
 <div class="hero"><div class="heroText"><div class="overline">MINECRAFT JAVA EDITION · NEXUS</div><div class="version">1.21.11</div><div class="recommended">●　НОВОЕ ПОКОЛЕНИЕ КЛИЕНТА</div><p class="heroCopy">Чистый интерфейс. Точная настройка. Современный Minecraft — без лишней нагрузки.</p><div class="launchrow"><button class="play" id="play">▶　Играть</button><span class="ready"><i></i><span id="status">Профиль готов к настройке</span></span></div><div class="microstats"><span><b>Fabric</b>Загрузчик</span><span><b>Modern</b>Профиль</span><span><b id="modcount">14 модулей</b>Визуальная система</span></div></div></div>
 <div class="profiles"><div class="sectiontop"><h2>Игровые профили</h2><span>Две независимые конфигурации</span></div><div class="profilegrid" id="profilegrid"></div></div>
</section>
<section class="view" id="visuals">
 <div class="viewhead"><div><div class="overline">IN-GAME CUSTOMIZATION</div><h1>Визуалы</h1><p>Настрой HUD и эффекты современного Minecraft. Изменения пока демонстрируются в превью.</p></div><button class="savebtn" id="resetVisuals">Сбросить</button></div>
 <div class="visual-layout">
  <div class="game-preview">
   <div class="previewtop"><span>ПРЕДПРОСМОТР · OVERWORLD</span><span class="live"><i></i> LIVE PREVIEW</span></div>
   <div class="fakegame">
    <div class="hudtop"><div class="coords">XYZ&nbsp; 124.5 / 72 / -38.2</div><div class="compass">W　 NW　 <b>N</b>　 NE　 E</div><div class="fps">FPS <b>184</b><br>Ping <b>24 ms</b><br>Biome <b>Plains</b></div></div>
    <div class="crosshair">+</div>
    <div class="target"><div class="targethead"><span class="mobface">☻</span><span><b>Zombie</b><small>Undead · 20 / 20 HP</small></span></div><div class="hpbar"><i></i></div></div>
    <div class="keystrokes"><div class="key">W</div><div class="keyrow"><div class="key">A</div><div class="key">S</div><div class="key">D</div></div><div class="keyrow"><div class="key wide">SPACE</div><div class="key">LMB <b>8</b></div><div class="key">RMB <b>2</b></div></div></div>
    <div class="status-effects"><div>✦ Speed II <b>0:42</b></div><div>✚ Regeneration <b>0:08</b></div></div>
    <div class="armor"><span>◆</span><span>◆</span><span>◆</span><span>◆</span></div>
    <div class="hotbar"><div class="slot active">⚔</div><div class="slot">▧</div><div class="slot">✦</div><div class="slot"></div><div class="slot"></div><div class="slot"></div><div class="slot"></div><div class="slot"></div><div class="slot">▣</div></div>
    <div class="previewhint">Демонстрационный HUD · не реальный игровой кадр</div>
   </div>
   <div class="previewfoot"><span>HUD SCALE <b id="scaleValue">100%</b></span><input id="hudScale" type="range" min="75" max="125" value="100"><span>SAFE AREA</span></div>
  </div>
  <div class="visual-controls">
   <div class="control-card"><div class="control-title"><b>HUD-модули</b><small>Включай только нужное</small></div>
    <div class="module"><span><i>⌁</i><b>Keystrokes</b><small>Клавиши и клики</small></span><button class="toggle on"></button></div>
    <div class="module"><span><i>◷</i><b>FPS / Ping</b><small>Статистика игры</small></span><button class="toggle on"></button></div>
    <div class="module"><span><i>⌖</i><b>Coordinates</b><small>XYZ и направление</small></span><button class="toggle on"></button></div>
    <div class="module"><span><i>♢</i><b>Armor Status</b><small>Прочность экипировки</small></span><button class="toggle on"></button></div>
    <div class="module"><span><i>✚</i><b>Effects HUD</b><small>Зелья и эффекты</small></span><button class="toggle on"></button></div>
    <div class="module"><span><i>◎</i><b>Target Info</b><small>Цель под прицелом</small></span><button class="toggle on"></button></div>
    <div class="module"><span><i>▤</i><b>Item Cooldowns</b><small>Перезарядки предметов</small></span><button class="toggle"></button></div>
    <div class="module"><span><i>◉</i><b>Minimap</b><small>Мини-карта (опционально)</small></span><button class="toggle"></button></div>
   </div>
   <div class="control-card"><div class="control-title"><b>Внешний вид</b><small>Тонкая настройка</small></div>
    <label class="field">Акцентный цвет<div class="swatches"><button class="swatch active" data-color="#a78bfa" style="background:#a78bfa"></button><button class="swatch" data-color="#70d8ce" style="background:#70d8ce"></button><button class="swatch" data-color="#8bb9ff" style="background:#8bb9ff"></button><button class="swatch" data-color="#d9a7ff" style="background:#d9a7ff"></button><button class="swatch" data-color="#c5e58b" style="background:#c5e58b"></button></div></label>
    <label class="field">Стиль панелей<select id="panelStyle"><option>Glass · Прозрачный</option><option>Solid · Плотный</option><option>Minimal · Без фона</option></select></label>
    <label class="field">Анимация HUD<select><option>Плавная</option><option>Минимальная</option><option>Выключена</option></select></label>
   </div>
  </div>
 </div>
</section>
<section class="view" id="profiles"><div class="viewhead"><div><div class="overline">SEPARATE GAME ENVIRONMENTS</div><h1>Профили</h1><p>Раздельные папки, настройки и наборы модификаций.</p></div></div><div class="profilegrid large" id="profilegrid2"></div><div class="info-card"><b>Изоляция профилей</b><p>Vanilla не загружает моды и конфигурации профиля Visuals + Mods. Переключение не смешивает игровые файлы.</p></div></section>
<section class="view" id="settings"><div class="viewhead"><div><div class="overline">CLIENT PREFERENCES</div><h1>Настройки</h1><p>Лёгкий лаунчер, фоновые процессы под контролем.</p></div></div><div class="settings-card"><div class="setting"><span><b>Закрывать лаунчер после запуска</b><small>Освободить ресурсы во время игры</small></span><button class="toggle on"></button></div><div class="setting"><span><b>Ограничить анимации</b><small>Снизить нагрузку интерфейса</small></span><button class="toggle on"></button></div><div class="setting"><span><b>Проверять целостность файлов</b><small>Контроль версий и библиотек</small></span><button class="toggle on"></button></div><div class="setting"><span><b>Память Java</b><small>Начальное значение для профиля</small></span><select><option>4 GB</option><option>3 GB</option><option>6 GB</option><option>8 GB</option></select></div></div></section>
</main>
<div class="modal hidden" id="modal"><div class="modalbox"><button class="x" id="modalClose">×</button><div class="modalicon">M</div><h2>Вход через Microsoft</h2><p>Для игры с лицензией Java Edition будет использоваться официальный OAuth Device Code Flow. Пароль вводится только на сайте Microsoft.</p><div class="authstep">Авторизация ещё не подключена в этой визуальной сборке.</div><button class="play small" id="authStart">Продолжить</button><small class="safety">На следующем этапе добавим проверку Xbox/XSTS, Minecraft Services и владения Java Edition.</small></div></div>
<div class="toast" id="toast"></div>`;

function card(p:Profile){return `<button class="profilecard ${p.id===selected?"selected":""}" data-id="${p.id}"><div class="cardart ${p.id}"><span>${p.id==="vanilla"?"▰":"✦"}</span></div><div class="cardbody"><div class="cardtitle"><b>${p.name}</b><span class="check">${p.id===selected?"✓":""}</span></div><p>${p.description}</p><small>${p.minecraft_version} · ${p.loader}</small></div></button>`}
function renderProfiles(){for(const id of ["profilegrid","profilegrid2"]){const el=document.getElementById(id);if(el)el.innerHTML=profiles.map(card).join("");}document.querySelectorAll<HTMLButtonElement>(".profilecard").forEach(el=>el.onclick=()=>{selected=el.dataset.id!;renderProfiles();const p=profiles.find(x=>x.id===selected)!;document.querySelector(".version")!.textContent=p.minecraft_version;document.querySelector("#status")!.textContent=`${p.name} · ${p.loader}`;toast(`Выбран профиль ${p.name}`);});}
renderProfiles();
function toast(s:string){const t=document.querySelector<HTMLDivElement>("#toast")!;t.textContent=s;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2400)}
document.querySelector("#play")!.addEventListener("click",()=>toast("Визуальный этап: игровой запуск пока не подключён."));
document.querySelector("#login")!.addEventListener("click",()=>document.querySelector("#modal")!.classList.remove("hidden"));
document.querySelector("#modalClose")!.addEventListener("click",()=>document.querySelector("#modal")!.classList.add("hidden"));
document.querySelector("#authStart")!.addEventListener("click",()=>toast("Microsoft OAuth подключим на этапе авторизации."));
document.querySelectorAll<HTMLButtonElement>(".toggle").forEach(b=>b.addEventListener("click",()=>b.classList.toggle("on")));
document.querySelectorAll<HTMLButtonElement>(".swatch").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".swatch").forEach(x=>x.classList.remove("active"));b.classList.add("active");document.documentElement.style.setProperty("--accent",b.dataset.color!);document.querySelector(".fakegame")?.setAttribute("style",`--hud-accent:${b.dataset.color}`)}));
document.querySelector("#hudScale")!.addEventListener("input",e=>{const v=(e.target as HTMLInputElement).value;document.querySelector("#scaleValue")!.textContent=v+"%";document.querySelector(".fakegame")!.setAttribute("style",`--hud-scale:${Number(v)/100}`)});
document.querySelector("#resetVisuals")!.addEventListener("click",()=>{document.querySelectorAll(".module .toggle").forEach(x=>x.classList.add("on"));(document.querySelector("#hudScale") as HTMLInputElement).value="100";document.querySelector("#scaleValue")!.textContent="100%";toast("Параметры визуалов сброшены")});
document.querySelectorAll<HTMLElement>("[data-view]").forEach(el=>el.addEventListener("click",()=>{const id=el.dataset.view!;document.querySelectorAll(".view").forEach(x=>x.classList.remove("active"));document.querySelector(`#${id}`)?.classList.add("active");document.querySelectorAll("[data-view]").forEach(x=>x.classList.toggle("active",x===el));}));
const isTauri=!!(window as any).__TAURI_INTERNALS__;
if(isTauri){invoke<Profile[]>("list_profiles").then(data=>{if(data?.length){profiles.splice(0,profiles.length,...data);renderProfiles()}}).catch(()=>{});}
