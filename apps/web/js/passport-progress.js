/* Read-only summaries of earned stamps; repeat orders still earn stamps. */
function passportProgress(stamps, restaurants, capacity) {
 const catalog=new Map(restaurants.map(r=>[r.id,r]));
 const visited=new Set(stamps.map(s=>s.id).filter(id=>catalog.has(id)));
 const cuisines=[...new Set(restaurants.map(r=>r.c))].sort();
 const explored=new Set([...visited].map(id=>catalog.get(id).c));
 const history=stamps.map((s,index)=>{
  const time=s.ts==null||s.ts===""?NaN:new Date(s.ts).getTime();
  const fallback=s.d?new Date(s.d).getTime():NaN;
  return {stamp:s,restaurant:catalog.get(s.id),time:Number.isFinite(time)?time:Number.isFinite(fallback)?fallback:null,index};
 }).sort((a,b)=>(b.time??-Infinity)-(a.time??-Infinity)||b.index-a.index);
 return {earned:stamps.length,capacity,visited:visited.size,restaurants:catalog.size,cuisines,explored,history};
}

function passportProgressHtml(stamps,restaurants,capacity){
 const p=passportProgress(stamps,restaurants,capacity);
 const metric=(label,count,total)=>`<div class="passport-metric"><b>${count} / ${total}</b><span>${label}</span><progress aria-label="${label}" value="${count}" max="${total||1}"></progress></div>`;
 return `<section class="passport-section" aria-labelledby="passport-progress-title"><div class="passport-section-heading"><span class="passport-kicker">YOUR CULINARY JOURNEY</span><h2 id="passport-progress-title">Exploration progress</h2><p>Track your stamp collection and discover new restaurants and cuisines. Progress reflects earned stamps, not reservations.</p></div>
 <div class="passport-metrics">${metric("Stamps collected",p.earned,p.capacity)}${metric("Restaurants explored",p.visited,p.restaurants)}${metric("Cuisines explored",p.explored.size,p.cuisines.length)}</div>
 <h3 class="passport-progress-subtitle">Cuisine checklist</h3><ul class="passport-cuisines">${p.cuisines.map(c=>`<li><span>${esc(c)}</span><small>${p.explored.has(c)?"✓ Explored":"Not yet explored"}</small></li>`).join("")}</ul>
 ${!p.earned?'<p class="passport-progress-empty">Your journey starts with your first order. <a href="explore.html">Explore restaurants</a> to earn a stamp.</p>':""}
 ${p.earned>=capacity?'<p class="sub">Your stamp collection is full. Exploration progress reflects only recorded stamps.</p>':""}</section>
 <section class="passport-section" aria-labelledby="passport-history-title"><div class="passport-section-heading"><span class="passport-kicker">A TRAIL OF GOOD MEALS</span><h2 id="passport-history-title">Stamp history</h2><p>Newest first. Each entry represents one earned stamp, including repeat orders.</p></div>
 ${p.history.length?`<ol class="passport-history">${p.history.map(({stamp:s,restaurant:r,time})=>`<li><span class="passport-history-icon" aria-hidden="true">${esc(r?.e||s.e||"🍴")}</span><div><b>${esc(s.n||r?.n||"Unknown restaurant")}</b><small>${esc(r?.c||"Cuisine unavailable")}${r?.city?" · "+esc(r.city):""}</small></div><span class="passport-history-date">${time===null?"Date unavailable":esc(new Date(time).toLocaleDateString(undefined,{year:"numeric",month:"short",day:"numeric"}))}</span></li>`).join("")}</ol>`:'<p class="passport-progress-empty">No stamps yet. Your earned stamps will appear here after your first order.</p>'}</section>`;
}

if(typeof module!=="undefined")module.exports={passportProgress};
