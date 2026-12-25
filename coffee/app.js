{
// 每款咖啡：文案、步骤 [结束进度, 标题, 说明]、手写标注 [起, 止, 文字]、配方 [名称, 用量, 毫升, 颜色]
const DRINKS=[
{id:'latte',name:'冰拿铁',en:'Iced Latte',taste:'奶香、焦糖、顺滑',kind:'冰饮，牛奶基底',c:'#7d4b28',rim:53,
 steps:[[.28,'一杯冰','杯子先冰过再用，冰块放到略高出杯口。'],[.58,'冷牛奶','全脂鲜奶直接从冰箱拿出来，倒到杯子六分满。'],[1,'慢慢沉','浓缩顺着冰块往下倒，咖啡会一缕一缕落进牛奶里。']],
 notes:[[.03,.25,'方冰 120 克'],[.33,.55,'冷牛奶'],[.65,.92,'双份浓缩'],[.95,2,'先别搅']],
 recipe:[['双份浓缩','36 毫升',36,'#5a2f17'],['冷藏全脂牛奶','160 毫升',160,'#ecdcc3'],['冰块','120 克']],tip:'喝之前轻轻搅三圈，奶和咖啡刚好融在一起。'},
{id:'orange',name:'橙汁美式',en:'Orange Americano',taste:'鲜橙、清爽、微苦',kind:'冰饮，果汁基底',c:'#b9540a',rim:43,
 steps:[[.25,'满杯冰','高杯装满冰，分层才稳。'],[.53,'鲜榨橙汁','选偏甜的橙子，过滤掉果肉，倒到一半高。'],[1,'日落分层','浓缩倒在冰块上，让它停在橙汁上面，再放橙片和薄荷。']],
 notes:[[.03,.23,'方冰 130 克'],[.30,.49,'鲜榨橙汁'],[.58,.81,'双份浓缩'],[.88,2,'橙片和薄荷']],
 recipe:[['双份浓缩','36 毫升',36,'#5a2f17'],['鲜榨橙汁','120 毫升',120,'#f58f1c'],['冰块','130 克'],['橙片、薄荷','各少许']],tip:'橙汁偏酸时，加 5 毫升糖浆，层次也会更清楚。'},
{id:'affogato',name:'阿芙佳朵',en:'Affogato',taste:'香草、浓郁、冷热交融',kind:'甜品，冰淇淋基底',c:'#7a401d',rim:52,nx:5.5,
 steps:[[.42,'三球香草','冰淇淋要冻得够硬，挖好马上放进冰过的杯子。'],[.77,'淋上浓缩','刚萃好的浓缩从最高处淋下去，趁热。'],[1,'一点酥脆','插一根蛋卷，放三颗咖啡豆，立刻开吃。']],
 notes:[[.03,.36,'香草冰淇淋'],[.49,.75,'热浓缩'],[.82,2,'再加蛋卷']],
 recipe:[['双份浓缩','36 毫升',36,'#5a2f17'],['香草冰淇淋','3 球，约 120 克',120,'#f3e2bd'],['蛋卷','1 根'],['咖啡豆','3 颗']],tip:'从萃取到上桌，别超过一分钟。'},
{id:'matcha',name:'抹茶浓缩',en:'Matcha Espresso',taste:'青草、奶甜、回甘',kind:'冰饮，牛奶基底',c:'#4f7220',rim:46,
 steps:[[.48,'牛奶打底','加冰，再倒入冷牛奶，这是最重的一层。'],[.71,'一层抹茶','3 克抹茶用 80 度的水刷开，沿着冰块慢慢倒。'],[1,'三色分明','最后放浓缩，倒得越慢，边界越清楚。']],
 notes:[[.03,.22,'方冰 120 克'],[.29,.45,'冷牛奶'],[.53,.69,'抹茶液'],[.76,.95,'双份浓缩'],[.97,2,'三层，不搅']],
 recipe:[['双份浓缩','36 毫升',36,'#5a2f17'],['抹茶液','60 毫升',60,'#84a83e'],['冷藏全脂牛奶','120 毫升',120,'#ecdcc3'],['冰块','120 克']],tip:'抹茶先过筛再冲，不会结块。'},
{id:'cappuccino',name:'卡布奇诺',en:'Cappuccino',taste:'绵密、可可、温暖',kind:'热饮，牛奶基底',c:'#80502c',rim:62,nx:2.5,
 steps:[[.33,'双份浓缩','杯子先温热，浓缩直接萃在杯底。'],[.71,'绵密奶泡','牛奶打到 60 度左右，奶泡细得像缎面，稳稳倒进中心。'],[1,'撒上可可','无糖可可粉从高处轻轻筛下来，薄薄一层就好。']],
 notes:[[.06,.29,'双份浓缩'],[.40,.67,'热奶泡'],[.74,2,'无糖可可粉']],
 recipe:[['双份浓缩','36 毫升',36,'#5a2f17'],['热牛奶和奶泡','120 毫升',120,'#ecdcc3'],['无糖可可粉','少许']],tip:'牛奶别超过 65 度，再热就没有甜味了。'},
{id:'americano',name:'冰美式',en:'Iced Americano',taste:'干净、坚果、柠檬香',kind:'冰饮，清水基底',c:'#8d4a1e',rim:43,
 steps:[[.25,'大块冰','冰块越大，化得越慢，味道越稳。'],[.53,'一杯清水','用过滤水，先加水再加咖啡，油脂会留在上面。'],[1,'化开','浓缩在水里慢慢散开，最后挂一片柠檬。']],
 notes:[[.03,.23,'方冰 130 克'],[.30,.49,'冰的过滤水'],[.58,.82,'双份浓缩'],[.89,2,'一片柠檬']],
 recipe:[['双份浓缩','36 毫升',36,'#5a2f17'],['冰过滤水','150 毫升',150,'#cfe3ea'],['冰块','130 克'],['柠檬片','1 片']],tip:'想喝淡一点，水加到 180 毫升。'}];
const N=DRINKS.length,FR=40,FW=660,FH=880,PER=4;
const $=s=>document.querySelector(s),clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mod=(a,n)=>((a%n)+n)%n;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const hero=$('header'),reel=$('#reel'),info=$('#info'),cv=$('#cv'),g=cv.getContext('2d'),note=$('#note');
let cur=0,pos=0,goal=0,drag=null,shown=-1,frame=0,last='';

reel.innerHTML=DRINKS.map(d=>`<div class="cup"><img src="img/${d.id}-soft.webp" alt=""><img src="img/${d.id}.webp" alt="${d.name}"></div>`).join('');
$('#marks').innerHTML=DRINKS.map((d,i)=>`<button data-i="${i}">${d.name}</button>`).join('');
$('#grid').innerHTML=DRINKS.map((d,i)=>`<button data-make="${i}"><img src="img/${d.id}.webp" alt="" loading="lazy"><b>${d.name}</b><span class="bar">${d.recipe.filter(r=>r[2]).map(r=>`<i style="flex:${r[2]};background:${r[3]}"></i>`).join('')}</span><small>${d.recipe.filter(r=>r[2]).map(r=>r[0]+' '+r[1]).join('<br>')}</small></button>`).join('');
const cups=[...document.querySelectorAll('.cup')],marks=[...document.querySelectorAll('#marks button')];

// ---- 动画帧：每张雪碧图 4 帧，按需载入
const store={};
function load(i){
  const id=DRINKS[i].id;if(store[id])return store[id];
  const s=store[id]={sheets:[],ok:0,big:new Image()};s.big.src=`img/${id}-full.webp`;
  for(let k=0;k<FR/PER;k++){const m=new Image();m.onload=()=>{s.ok++;last=''};m.src=`seq/${id}-${k}.webp`;s.sheets.push(m)}
  s.big.onload=()=>{last=''};return s;
}
const ready=m=>m&&m.complete&&m.naturalWidth;
function draw(t){
  const s=store[DRINKS[cur].id];if(!s)return;
  const n=s.sheets.length;$('#load').textContent=s.ok<n?`正在准备 ${Math.round(s.ok/n*100)}%`:'';
  let f=Math.round(t*(FR-1)),end=f===FR-1&&ready(s.big);
  const key=cur+'/'+f+end+cv.width;if(key===last)return;
  if(!end){let k=f;while(k>=0&&!ready(s.sheets[k/PER|0]))k--;if(k<0){g.clearRect(0,0,cv.width,cv.height);return}f=k}
  last=key;g.clearRect(0,0,cv.width,cv.height);g.imageSmoothingQuality='high';
  if(end)g.drawImage(s.big,0,0,cv.width,cv.height);
  else{const q=f%PER;g.drawImage(s.sheets[f/PER|0],q%2*FW,(q>>1)*FH,FW,FH,0,0,cv.width,cv.height)}
}

// ---- 切换咖啡
function pick(i){
  cur=i;const d=DRINKS[i];document.documentElement.style.setProperty('--c',d.c);
  marks.forEach((m,k)=>{m.classList.toggle('on',k===i);m.setAttribute('aria-pressed',k===i)});
  info.classList.add('swap');clearTimeout(pick.a);pick.a=setTimeout(()=>{
    info.querySelector('.kind').textContent=d.kind;info.querySelector('h2').textContent=d.name;info.querySelector('.en').textContent=d.en;info.querySelector('.taste').textContent=d.taste;info.classList.remove('swap')},shown<0||still?0:180);
  const nx=DRINKS[(i+1)%N];
  $('#steps').innerHTML=d.steps.map(s=>`<section class="step"><div><p>${s[2]}</p><h2>${s[1]}</h2></div></section>`).join('');
  $('#card').innerHTML=`<h2>${d.name}</h2><p class="en" lang="en">${d.en}</p><dl>${d.recipe.map(r=>`<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join('')}</dl><p class="tip">${d.tip}</p><button class="nx" data-make="${(i+1)%N}">下一杯：${nx.name}</button><button class="re" data-make="${i}">再做一次</button>`;
  cv.setAttribute('aria-label',d.name+'的制作过程');note.style.setProperty('--rim',d.rim+'%');note.style.setProperty('--nx',(d.nx||0)+'%');
  shown=i;last='';measure();clearTimeout(pick.b);pick.b=setTimeout(()=>load(i),shown<0?0:350);
}
const turn=n=>{goal=Math.round(goal)+n;hero.classList.add('moved')};
const near=i=>{let k=mod(i-goal,N);if(k>N/2)k-=N;return k};
function reelDraw(){
  const w=innerWidth,small=w<=720,gap=small?w*.62:Math.min(w*.235,reel.offsetHeight*.66);
  cups.forEach((c,i)=>{let d=mod(i-pos+N/2,N)-N/2,a=Math.abs(d);
    c.style.transform=`translateX(calc(-50% + ${(d*gap*(1-.06*a)).toFixed(1)}px)) translateY(${(-a*1.5).toFixed(2)}%) scale(${(1-.13*Math.min(a,2.5)).toFixed(3)})`;
    c.style.opacity=!small&&d>1?clamp(1-(d-1.08)*2):clamp(3-a*1.15);c.style.zIndex=9-Math.round(a);c.style.visibility=a>2.6?'hidden':'';
    const s=clamp(1.15-a*1.3);c.lastChild.style.opacity=s;c.firstChild.style.opacity=clamp((1-s)*1.6)});
}
hero.addEventListener('pointerdown',e=>{if(e.target.closest('button,a')||e.button)return;drag={x:e.clientX,g:goal,v:0,lx:e.clientX};});
addEventListener('pointermove',e=>{if(!drag)return;const u=innerWidth<=720?innerWidth*.62:innerWidth*.235;if(Math.abs(e.clientX-drag.x)>4)hero.classList.add('drag','moved');drag.v=e.clientX-drag.lx;drag.lx=e.clientX;goal=drag.g-(e.clientX-drag.x)/u});
const drop=()=>{if(!drag)return;const moved=goal-drag.g;goal=Math.abs(moved)>.12&&Math.abs(moved)<.5?drag.g+Math.sign(moved):Math.round(goal);drag=null;hero.classList.remove('drag')};
addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
hero.addEventListener('keydown',e=>{const k={ArrowLeft:-1,ArrowRight:1}[e.key];if(k){e.preventDefault();turn(k)}});
let wheel=0;hero.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;e.preventDefault();const n=Date.now();if(n-wheel>420&&Math.abs(e.deltaX)>8){wheel=n;turn(Math.sign(e.deltaX))}},{passive:false});
$('#prev').onclick=()=>turn(-1);$('#next').onclick=()=>turn(1);

// ---- 滚动与制作进度
let keys=[],recipeY=0,buildY=0;
const top_=e=>e.getBoundingClientRect().top+scrollY;
function measure(){
  const small=innerWidth<=720,vh=innerHeight,d=DRINKS[cur];buildY=top_($('#build'));
  recipeY=small?top_($('#recipe'))-vh*.66:top_($('#recipe'));
  let from=0;keys=[[buildY-vh*.12,0]];
  document.querySelectorAll('.step').forEach((s,i)=>{const y=small?top_(s)-vh*.14:top_(s)-vh*.0,to=d.steps[i][0];keys.push([y,from+(to-from)*(i==2?.45:.5)]);from=to});
  keys.push([recipeY-vh*(small?.02:.1),1]);
  const r=$('#rig'),q=Math.min(devicePixelRatio||1,2);const w=Math.round(Math.min(r.offsetWidth*q,1320));if(cv.width!==w){cv.width=w;cv.height=Math.round(w*4/3)}last='';
}
const progress=y=>{if(y<=keys[0][0])return 0;for(let i=1;i<keys.length;i++)if(y<keys[i][0]){const[a,b]=[keys[i-1],keys[i]];return b[1]===a[1]?a[1]:a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0])}return 1};
function go(id){const y={collection:0,build:buildY+innerHeight*.02,recipe:recipeY+2}[id];scrollTo({top:y,behavior:still?'auto':'smooth'})}
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-to]');if(a){e.preventDefault();load(cur);return go(a.dataset.to)}
  const m=e.target.closest('[data-i]');if(m){goal+=near(+m.dataset.i);hero.classList.add('moved');return}
  const k=e.target.closest('[data-make]');if(k){const i=+k.dataset.make;goal+=near(i);pos=goal=Math.round(goal);if(i!==cur)pick(i);load(i);frame=0;scrollTo({top:buildY,behavior:'instant'});frame=0}
});
const links=[...document.querySelectorAll('nav a')];
function tick(){
  if(Math.abs(goal-pos)>.0005){pos+=(goal-pos)*(still?1:.13);reelDraw()}
  const near_=mod(Math.round(goal),N);if(near_!==cur)pick(near_);
  const y=scrollY,t=progress(y);frame+=(t-frame)*(still?1:.16);if(Math.abs(t-frame)<.0015)frame=t;
  if(y>buildY-innerHeight){draw(frame);
    const n=DRINKS[cur].notes.find(n=>frame>=n[0]&&frame<=n[1]);if(n&&note.dataset.t!==n[2]){note.dataset.t=n[2];note.firstElementChild.textContent=n[2]}note.style.opacity=n?1:0;
    document.querySelectorAll('.step div').forEach(s=>{const r=s.getBoundingClientRect(),h=innerHeight;s.style.opacity=innerWidth<=720?clamp((s.parentNode.getBoundingClientRect().bottom/h-.96)/.15)*clamp((.88-r.top/h)/.14):1})}
  const at=y>recipeY-innerHeight*.3?2:y>buildY-innerHeight*.5?1:0;links.forEach((l,i)=>l.classList.toggle('on',i===at));
  requestAnimationFrame(tick);
}
addEventListener('resize',()=>{measure();reelDraw()});
pick(0);load(0);reelDraw();measure();document.fonts?.ready.then(measure);addEventListener('load',measure);tick();
}
