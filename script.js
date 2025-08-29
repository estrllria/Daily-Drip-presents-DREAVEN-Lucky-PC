/* =========================
   DREAVEN LUCKY PULL – JS
   ========================= */

/* ---------- Card catalog (Drive download endpoint) ---------- */
const CARDS = [
  // BERN
  { id:'bern-c', name:'Bern', group:'DREAVEN', rarity:'Common',
    image:'https://drive.google.com/uc?export=download&id=1bi5qg-tUW_FMuw_2Dd1A-NbfyfSz0UxX' },
  { id:'bern-u', name:'Bern', group:'DREAVEN', rarity:'Uncommon',
    image:'https://drive.google.com/uc?export=download&id=1E8q8RUd-_FAliPBR2dP2aZPmTcs5Psmo' },
  { id:'bern-r', name:'Bern', group:'DREAVEN', rarity:'Rare',
    image:'https://drive.google.com/uc?export=download&id=1AuNts_oDjlpVfPaEN4RE3BPZLgEKXoGk' },
  { id:'bern-l', name:'Bern', group:'DREAVEN', rarity:'Legendary',
    image:'https://drive.google.com/uc?export=download&id=1AuNts_oDjlpVfPaEN4RE3BPZLgEKXoGk' },

  // PHOEBUS
  { id:'phoebus-c', name:'Phoebus', group:'DREAVEN', rarity:'Common',
    image:'https://drive.google.com/uc?export=download&id=1tOVlKa9cJmjsPwdyjmbBIpZYiKPOuv6a' },
  { id:'phoebus-u', name:'Phoebus', group:'DREAVEN', rarity:'Uncommon',
    image:'https://drive.google.com/uc?export=download&id=112zC2lwIwV-DzqkVXrZoDHJVmvBCTC-J' },
  { id:'phoebus-r', name:'Phoebus', group:'DREAVEN', rarity:'Rare',
    image:'https://drive.google.com/uc?export=download&id=18fyvmRJWaCB6CXCyodNEpMiQkXVAc8Yn' },
  { id:'phoebus-l', name:'Phoebus', group:'DREAVEN', rarity:'Legendary',
    image:'https://drive.google.com/uc?export=download&id=1GKd9VhOpoAl9Nv0tjwtF8_WuUp7FVa54' },

  // GELO
  { id:'gelo-c', name:'Gelo', group:'DREAVEN', rarity:'Common',
    image:'https://drive.google.com/uc?export=download&id=1jL_yUjcckdNE623KHEa8xxWj3CDi99RA' },
  { id:'gelo-u', name:'Gelo', group:'DREAVEN', rarity:'Uncommon',
    image:'https://drive.google.com/uc?export=download&id=1778T6csKWJbDvf7tRuA6HGa0TnHlKy5t' },
  { id:'gelo-r', name:'Gelo', group:'DREAVEN', rarity:'Rare',
    image:'https://drive.google.com/uc?export=download&id=1qy9fqFmi3xygYYhfCkOD_Xnf0G65lVge' },
  { id:'gelo-l', name:'Gelo', group:'DREAVEN', rarity:'Legendary',
    image:'https://drive.google.com/uc?export=download&id=1YGRWq3WsEkn0L2SHN-GnE8N7ztBD-jo7' },

  // LEROY
  { id:'leroy-c', name:'Leroy', group:'DREAVEN', rarity:'Common',
    image:'https://drive.google.com/uc?export=download&id=14xayhhhGLFvPM3s2cHrjfPvpwBWxpQsr' },
  { id:'leroy-u', name:'Leroy', group:'DREAVEN', rarity:'Uncommon',
    image:'https://drive.google.com/uc?export=download&id=1fyDS4FYeJJFYi_2O8BMbQSSph_vtIkTW' },
  { id:'leroy-r', name:'Leroy', group:'DREAVEN', rarity:'Rare',
    image:'https://drive.google.com/uc?export=download&id=1BVHrL7WYlHjoxpHyOIRUjm93PnoYoI4i' },
  { id:'leroy-l', name:'Leroy', group:'DREAVEN', rarity:'Legendary',
    image:'https://drive.google.com/uc?export=download&id=1UbMidCgIMEzI3pUiSRcbl8U0UGGWnzLG' },

  // HERB
  { id:'herb-c', name:'Herb', group:'DREAVEN', rarity:'Common',
    image:'https://drive.google.com/uc?export=download&id=1H6Bta1UHFCqfbQ6JuJy-va0p11qRnxNb' },
  { id:'herb-u', name:'Herb', group:'DREAVEN', rarity:'Uncommon',
    image:'https://drive.google.com/uc?export=download&id=18AuwcotmBOiIfJE7utyWD8huCKx1Smbk' },
  { id:'herb-r', name:'Herb', group:'DREAVEN', rarity:'Rare',
    image:'https://drive.google.com/uc?export=download&id=1f_qFp1fKnfGovCKowHo-iLy85yUL2zqk' },
  { id:'herb-l', name:'Herb', group:'DREAVEN', rarity:'Legendary',
    image:'https://drive.google.com/uc?export=download&id=1jgy8Ro8T3-gSWet2pmHTJCdcx8ePGm0k' },

  // CHESTER
  { id:'chester-c', name:'Chester', group:'DREAVEN', rarity:'Common',
    image:'https://drive.google.com/uc?export=download&id=1WjsyqYaIImMjD2dYdixOy0yERmPR4pHv' },
  { id:'chester-u', name:'Chester', group:'DREAVEN', rarity:'Uncommon',
    image:'https://drive.google.com/uc?export=download&id=1r7_al2PQ5ZnN2oEwr5xMtVAhWN-lloW9' },
  { id:'chester-r', name:'Chester', group:'DREAVEN', rarity:'Rare',
    image:'https://drive.google.com/uc?export=download&id=1q0VI-5oRHOALBV4ommbJ-2ovkEKyxgue' },
  { id:'chester-l', name:'Chester', group:'DREAVEN', rarity:'Legendary',
    image:'https://drive.google.com/uc?export=download&id=1WjsyqYaIImMjD2dYdixOy0yERmPR4pHv' },

  // HARU
  { id:'haru-c', name:'Haru', group:'DREAVEN', rarity:'Common',
    image:'https://drive.google.com/uc?export=download&id=1ASoVzuS_RvLUjwvlaX0DHIu3cgpkprCQ' },
  { id:'haru-u', name:'Haru', group:'DREAVEN', rarity:'Uncommon',
    image:'https://drive.google.com/uc?export=download&id=1RGnui76MTJQFJg0ydNmWOlIH5nlpX4VS' },
  { id:'haru-r', name:'Haru', group:'DREAVEN', rarity:'Rare',
    image:'https://drive.google.com/uc?export=download&id=1yGoPQijKx9cqXg4Z59hbIEDa4eScZrw6' },
  { id:'haru-l', name:'Haru', group:'DREAVEN', rarity:'Legendary',
    image:'https://drive.google.com/uc?export=download&id=1nwSvc9pUbW6oqCwmI8YFJK13QDv32fCb' },
];

/* ---------- odds + helpers ---------- */
const ODDS = { Common:60, Uncommon:25, Rare:10, Legendary:5 };
const qs = id => document.getElementById(id);
const wait = ms => new Promise(res => setTimeout(res, ms));
function el(tag, props={}, ...children){ const n=document.createElement(tag); Object.assign(n,props); children.forEach(c=>n.append(c)); return n; }
function setOddsText(){ const set=(id,v)=>{const e=qs(id); if(e) e.textContent=v+'%';}; set('oddsC',ODDS.Common); set('oddsU',ODDS.Uncommon); set('oddsR',ODDS.Rare); set('oddsL',ODDS.Legendary); }
setOddsText();

function pickRarity(){
  let r=Math.random()*100;
  for(const k of ['Common','Uncommon','Rare','Legendary']){ if(r<ODDS[k]) return k; r-=ODDS[k]; }
  return 'Common';
}
function drawFromPool(source){
  const rar=pickRarity();
  const pool=source.filter(c=>c.rarity===rar);
  return pool.length? pool[Math.floor(Math.random()*pool.length)] : source[Math.floor(Math.random()*source.length)];
}

/* ---------- image fallbacks for Drive ---------- */
function driveIdFrom(url){ const p=(url.match(/[?&]id=([^&]+)/)||[])[1]; if(p) return p; const d=url.split('/d/')[1]; return d? d.split('/')[0] : null; }
function imageWithFallback(src,alt){
  const img=el('img',{src,alt}); const id=driveIdFrom(src); let tries=0;
  img.onerror=()=>{ if(!id) return; tries++; if(tries===1) img.src=`https://drive.google.com/uc?export=view&id=${id}`;
                    else if(tries===2) img.src=`https://drive.google.com/thumbnail?id=${id}&sz=w1200`; };
  return img;
}

/* ---------- glow classes ---------- */
const glowClass={ Common:'glow-common', Uncommon:'glow-uncommon', Rare:'glow-rare', Legendary:'glow-legendary' };
const ringClass={ Common:'c', Uncommon:'u', Rare:'r', Legendary:'l' };

/* ---------- state ---------- */
const reveal=qs('reveal'), historyEl=qs('history'); let history=[]; let lastDraw=null;

/* ---------- UI helpers ---------- */
function showLoading(){
  reveal.innerHTML=''; reveal.append( el('div',{className:'card back'}, el('div',{className:'spinner'})) );
}
function renderActions(canAdd){
  let row=document.querySelector('#reveal .actions');
  if(!row){ row=el('div',{className:'actions'}); reveal.append(row); }
  row.innerHTML='';
  const keep=el('button',{className:'keep'},'Add to Recent'); keep.disabled=!canAdd;
  keep.onclick=()=>{ if(!lastDraw) return; pushHistory(lastDraw); keep.textContent='Added!'; keep.disabled=true; lastDraw=null; };
  row.append(keep);
  row.append( el('div',{className:'hint-tap'},'Tip: click the card to add it to Recent') );
}
function showCard(card){
  reveal.innerHTML='';
  const box=el('div',{className:`card flip-in ${glowClass[card.rarity]||''}`, title:'Click to add to Recent'});
  box.append(
    imageWithFallback(card.image, card.name),
    el('div',{className:'meta'}, el('div',{className:'badge'}, `${card.group} · ${card.name} (${card.rarity})`))
  );
  reveal.append(box);
  lastDraw=card; renderActions(true);
  box.onclick=()=>{ if(!lastDraw) return; pushHistory(lastDraw); lastDraw=null; renderActions(false); };
}
function pushHistory(card){
  history.unshift(card); history=history.slice(0,12); historyEl.innerHTML='';
  for(const c of history){
    const t=el('div',{className:`thumb ${ringClass[c.rarity]||''}`},
      imageWithFallback(c.image,c.name),
      el('div',{className:'tiny'},`${c.name} (${c.rarity})`)
    );
    historyEl.append(t);
  }
}

/* ---------- action ---------- */
qs('draw1').onclick = async () => {
  showLoading();                 // spinner/back
  await wait(500);               // 0.5s suspense
  const card = drawFromPool(CARDS);
  showCard(card);                // flip-in + glow
  // Only added to Recent when user clicks the button/card
};