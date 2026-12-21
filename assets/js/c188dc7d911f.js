(()=>{const figures={"ear": ["/assets/media/bdae8b6084999086.jpg", "/assets/media/65d12570852963a1.jpg", null, "/assets/media/0c46fceb9c630326.png", "/assets/media/1453978ee3dfa584.jpg", "/assets/media/7c0ee5032e735166.jpg"], "brain": ["/assets/media/3412664176f1fd7b.jpg", "/assets/media/e6cb78b76dc3263c.jpg", "/assets/media/ee6757e4886651f8.jpg", null]},captions={"ear": [["발달 시기에 따른 마우스 내이의 FOXG1과 GATA3 발현 위치입니다.", "FOXG1 and GATA3 expression in the mouse inner ear across developmental stages."], ["세포 유형과 발달 단계별 분포를 비교하고, 표지 유전자의 발현으로 세포 집단을 구분했습니다.", "Cell clusters are shown by type, dataset and developmental stage, alongside marker gene expression."], ["달팽이관 상피세포의 공발현 모듈 10개와 각 모듈의 중심 유전자 연결망입니다.", "Ten co-expression modules in cochlear epithelial cells and the network of their hub genes."], ["Foxg1과 Gata3의 발현 분포와 각 유전자에 높은 상관을 보이는 유전자들의 연결망입니다.", "Expression patterns of Foxg1 and Gata3 and networks of genes closely correlated with each."], ["배아 13.5일째 달팽이관에서 영역별 표지 단백질의 분포를 비교했습니다.", "Regional marker proteins in the mouse cochlear duct at embryonic day 13.5."], ["난청 관련 유전자와 공발현 모듈의 관계를 달팽이관의 영역별로 정리했습니다.", "Hearing loss genes mapped to co-expression modules and regions of the cochlear duct."]], "brain": [["Lhx2-Gfp 마우스에서 발달 단계별 GFP 신호와 대뇌피질 상층 및 뇌량의 분포를 확인했습니다.", "GFP reporter expression across developmental stages, including the upper cortex and corpus callosum."], ["LHX2DBD-EnR을 발현한 신경세포에서 대뇌피질 상층으로의 이동과 뇌량을 통한 축삭 투사에 이상이 나타났습니다.", "Neurons expressing LHX2DBD-EnR show impaired migration and callosal projection."], ["양쪽 대뇌반구에서 대조군과 실험군 신경세포의 위치와 축삭 경로를 비교했습니다.", "The two hemispheres show differences in neuronal position and axon trajectories between control and experimental cells."], ["산점도의 빨간 점은 발현이 증가한 유전자 55개, 파란 점은 감소한 유전자 195개입니다. 오른쪽은 발현이 감소한 유전자의 기능 분석입니다.", "The volcano plot shows 55 upregulated genes in red and 195 downregulated genes in blue. The right panel shows functional enrichment among downregulated genes."]]};const id=x=>document.getElementById(x),plate=id('plate'),study=id('studyReader'),idx={ear:0,brain:0},en=()=>document.documentElement.lang==='en'
let active=null
const pop=document.createElement('div')
pop.className='fnbar';pop.hidden=true;id('plateCaption').before(pop)
function controls(bar,k){
 bar.innerHTML='<button type="button">←</button><output aria-live="polite"></output><button type="button">→</button>'
 const [l,o,r]=bar.children
 l.onclick=()=>move(k||active,-1);r.onclick=()=>move(k||active,1)
}
function move(k,d){
 if(!k||idx[k]+d<0||idx[k]+d>=figures[k].length)return
 idx[k]+=d;render(k)
}
function render(k){
 const i=idx[k],n=figures[k].length,src=figures[k][i]||id('source-'+k).src,cap=captions[k][i][+en()],tag=(k==='ear'?'IJMS':'BBRC')+' · Fig. '+(i+1)
 function update(bar){
 const [l,o,r]=bar.children
 l.disabled=!i;r.disabled=i===n-1
 l.ariaLabel=en()?'Previous figure':'이전 그림';r.ariaLabel=en()?'Next figure':'다음 그림';o.textContent='Fig. '+(i+1)+' / '+n
 }
 update(id('bar-'+k))
 id('full-'+k).src=src;id('full-'+k).alt=cap;id('caption-'+k).textContent=cap
 id('expand-'+k).ariaLabel=tag+(en()?' · Enlarge':' 확대')
 if(active===k){
 if(id('plateCanvas').classList.contains('enlarged'))id('plateZoom').click()
 id('plateTitle').textContent=tag;id('plateImage').src=src;id('plateImage').alt=cap
 id('plateCaption').textContent=cap;pop.hidden=false;update(pop)
 }
}
function swipe(el,get){
 let x,y,block=false
 el.addEventListener('touchstart',e=>{block=false;x=e.touches.length===1?e.touches[0].clientX:null;y=e.touches[0].clientY},{passive:true})
 el.addEventListener('touchend',e=>{
 if(x==null||!get()||el.classList.contains('enlarged'))return
 const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5){block=true;move(get(),dx<0?1:-1);setTimeout(()=>block=false,400)}
 },{passive:true})
 el.addEventListener('click',e=>{if(block){e.preventDefault();e.stopImmediatePropagation()}},true)
}
controls(pop,null);swipe(id('plateCanvas'),()=>active)
for(const k of ['ear','brain']){
 controls(id('bar-'+k),k)
 const opener=id('detail-'+k),orig=opener.onclick
 opener.onclick=e=>{orig(e);idx[k]=0;render(k)}
 for(const prefix of ['preview','expand']){
 const btn=id(prefix+'-'+k),open=btn.onclick
 btn.onclick=()=>{if(prefix==='preview')idx[k]=k==='ear'?2:3;active=k;open();render(k)}
 }
 swipe(id('expand-'+k),()=>k)
}
plate.addEventListener('close',()=>{active=null;pop.hidden=true})
document.addEventListener('keydown',e=>{
 if(!['ArrowLeft','ArrowRight'].includes(e.key)||e.altKey||e.ctrlKey||e.metaKey)return
 const k=plate.open?active:study.open?(id('study-ear').hidden?'brain':'ear'):null
 if(!k||plate.open&&id('plateCanvas').classList.contains('enlarged'))return
 e.preventDefault();move(k,e.key==='ArrowLeft'?-1:1)
},true)
new MutationObserver(()=>{if(study.open)render(id('study-ear').hidden?'brain':'ear')}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
})();