
document.addEventListener("DOMContentLoaded", () => {
  const cfg = { ACADEMIC_YEARS, SETTINGS };
  const yearKey = "2025-2026";
  document.getElementById("yearTitle").textContent = yearKey;
  const printBtn = document.getElementById("printBtn");

  function nowTick(){
    const el = document.getElementById("now");
    const n = new Date();
    const fmt2 = x => x.toString().padStart(2,"0");
    el.textContent = `${fmt2(n.getHours())}:${fmt2(n.getMinutes())}:${fmt2(n.getSeconds())} — ${n.getFullYear()}-${fmt2(n.getMonth()+1)}-${fmt2(n.getDate())}`;
  }

  function render(yearKey){
    const container = document.getElementById("calendar");
    const data = cfg.ACADEMIC_YEARS[yearKey];
    if (!data){ container.innerHTML = "<div class='muted'>Veri bulunamadı</div>"; return; }

    // Helpers
    const fmt2 = n => n.toString().padStart(2,"0");
    const toISO = d => `${d.getFullYear()}-${fmt2(d.getMonth()+1)}-${fmt2(d.getDate())}`;
    const parseISO = s => { const [y,m,d] = s.split("-").map(Number); return new Date(y, m-1, d); };
    const sameDay = (a,b) => a.getFullYear()===b.getFullYear() && a.getMonth()===b.getMonth() && a.getDate()===b.getDate();
    const inRange = (d, s, e) => d >= s && d <= e;
    const isWeekend = d => [0,6].includes(d.getDay());

    // Compute bounds
    const allDates = data.phases.flatMap(p => [parseISO(p.start), parseISO(p.end)]).sort((a,b)=>a-b);
    const minD = allDates[0] || new Date(new Date().getFullYear(), 8, 1);
    const startMonth = (cfg.SETTINGS?.startMonth ?? 9) - 1;
    const months = cfg.SETTINGS?.months ?? 12;
    const baseYear = minD.getMonth() >= startMonth ? minD.getFullYear() : (minD.getFullYear()-1);
    const first = new Date(baseYear, startMonth, 1);

    const holidays = (data.holidays||[]).map(h => ({...h, d: parseISO(h.date)}));
    const today = new Date();

    // School day function
    function isSchoolDay(d){
      if (isWeekend(d)) return false;
      const inTerm = data.phases.some(p => p.key.includes("term") && inRange(d, parseISO(p.start), parseISO(p.end)));
      if (!inTerm) return false;
      const inBreak = data.phases.some(p => (p.key.includes("break")||p.key.includes("semester")||p.key.includes("summer")) && inRange(d, parseISO(p.start), parseISO(p.end)));
      if (inBreak) return false;
      const isHol = holidays.some(h => sameDay(d, h.d));
      return !isHol;
    }

    function tagForDate(d){
      let tag = null;
      for (const p of data.phases){
        const s = parseISO(p.start), e = parseISO(p.end);
        if (inRange(d, s, e)){
          if (p.key.includes("term1")) tag = "term1";
          else if (p.key.includes("term2")) tag = "term2";
          else if (p.key.includes("semester")) tag = "semester";
          else if (p.key.includes("summer")) tag = "summer";
          else if (p.key.includes("break")) tag = "break";
          else tag = "term1";
        }
      }
      if (holidays.some(h => sameDay(d, h.d))) tag = "holiday";
      return tag;
    }

    // Next phase
    let nextPhase = null;
    const nowDateOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    for (const p of data.phases){
      const start = parseISO(p.start);
      if (start >= nowDateOnly && (!nextPhase || start < parseISO(nextPhase.start))) nextPhase = p;
    }
    const nextLabelEl = document.getElementById("nextLabel");
    const countdownEl = document.getElementById("countdown");
    function msToDHMS(ms){
      if (ms < 0) ms = 0;
      const s = Math.floor(ms/1000);
      const d = Math.floor(s/86400), h = Math.floor((s%86400)/3600), m = Math.floor((s%3600)/60);
      return `${d} gün ${fmt2(h)}s ${fmt2(m)}d`;
    }
    function updateNext(){
      if (!nextPhase){ nextLabelEl.textContent = "—"; countdownEl.textContent = ""; return; }
      nextLabelEl.textContent = `${nextPhase.label} (${nextPhase.start})`;
      const t = parseISO(nextPhase.start);
      countdownEl.textContent = "• " + msToDHMS(t - new Date());
    }

    // Build months
    let html = `<div class="months">`;
    let schoolDayCount = 0;
    for (let i=0;i<months;i++){
      const mDate = new Date(first.getFullYear(), first.getMonth()+i, 1);
      const monthName = mDate.toLocaleString("tr-TR",{ month:"long"});
      const y = mDate.getFullYear();
      html += `<div class="month">
        <div class="month__head"><div class="month__name">${monthName} ${y}</div></div>
        <div class="week dow">` + ["Pzt","Sal","Çar","Per","Cum","Cts","Paz"].map(x=>`<div>${x}</div>`).join("") + `</div>`;

      const firstDow = (mDate.getDay()+6)%7;
      const daysInMonth = new Date(y, mDate.getMonth()+1, 0).getDate();
      let cells = [];

      for (let e=0;e<firstDow;e++) cells.push(`<div class="day empty"></div>`);

      for (let d=1; d<=daysInMonth; d++){
        const cur = new Date(y, mDate.getMonth(), d);
        const weekend = [0,6].includes(cur.getDay());
        const tag = tagForDate(cur);
        const klass = ["day", weekend ? "weekend": "", tag ? tag : "", (cur.toDateString()===today.toDateString()) ? "today" : ""].filter(Boolean).join(" ");
        if (isSchoolDay(cur)) schoolDayCount++;
        const isHol = (tag==="holiday");
        const holDot = isHol ? `<span class="dot" style="background:var(--c-holiday)"></span>` : "";
        cells.push(`<div class="${klass}" title="${toISO(cur)}">${d}${holDot}</div>`);
      }

      while (cells.length % 7 !== 0) cells.push(`<div class="day empty"></div>`);
      for (let w=0; w<cells.length; w+=7){
        html += `<div class="week">${cells.slice(w,w+7).join("")}</div>`;
      }

      // Month footer
      let mSchool = 0;
      for (let d=1; d<=daysInMonth; d++){
        const cur = new Date(y, mDate.getMonth(), d);
        if (isSchoolDay(cur)) mSchool++;
      }
      html += `<div class="month__footer"><span class="muted">Okul günü: ${mSchool}</span></div>`;
      html += `</div>`; // month
    }
    html += `</div>`;
    container.innerHTML = html;

    document.getElementById("schoolDays").textContent = schoolDayCount;
    updateNext();
    setInterval(updateNext, 60*1000);
  }

  render(yearKey);

  // Print
  printBtn.addEventListener("click", () => window.print());

  // Now ticker
  nowTick();
  setInterval(nowTick, 1000);
});
