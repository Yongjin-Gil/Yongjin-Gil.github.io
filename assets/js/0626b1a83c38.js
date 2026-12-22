(()=>{
const q=x=>document.querySelector(x),d=window.copy9={},t=(k,v)=>(d[k]=v,k),el=(tag,...a)=>{let n=document.createElement(tag);if(a.length)n.textContent=t(...a);return n},put=(x,...a)=>q(x).textContent=t(...a)
const link=(text,url)=>{let a=el('a');a.href=url;a.textContent=text;a.target='_blank';a.rel='noopener noreferrer';return a}
const edu=q('#training .detail-body')
edu.replaceChildren()
for(let [k,v,p,e] of [
['소프트웨어 기초','Software foundations','Python으로 자료구조와 알고리즘을 익히고, 문제의 입력 크기에 따라 풀이 방법과 시간 복잡도를 비교했습니다. SQL로 관계형 데이터베이스에서 필요한 데이터를 조회했습니다.','I practiced implementing data structures and algorithms in Python, compared how solutions scaled with input size, and wrote SQL queries against relational databases.'],
['웹 서비스 개발','Web development','Django REST Framework로 데이터를 조회하고 수정하는 API를 만들었습니다. Vue.js와 Axios를 사용해 사용자 입력에 따라 화면의 일부만 갱신하는 과정을 실습했습니다.','I built APIs for reading and updating records with Django REST Framework and used Vue.js and Axios to update views in response to user input.'],
['AI 트랙 · 프로젝트','AI track and projects','영화 검색 프로젝트에서는 질문과 관련된 문서를 검색하고 답변의 근거를 표시했습니다. 이미지 질의응답 과제에서는 비전언어모델을 미세 조정하고, 같은 검증 데이터에서 이미지 해상도에 따른 정답률 차이를 비교했습니다.','For a movie search application, I retrieved relevant documents and displayed the sources behind each answer. In a visual question answering project, I fine-tuned a vision-language model and compared accuracy across input resolutions on a fixed validation set.']])edu.append(el('strong',k,v),el('p',p,e))
edu.append(link(t('SSAFY 16기 교육과정 ↗','SSAFY cohort 16 curriculum (Korean) ↗'),'https://www.ssafy.com/swp/rps/req/reflet/SSAFY_16th_leaflet.pdf#page=4'))
let b=el('div');b.id='bachelor-en';b.className='abstract-text';b.lang='en';b.hidden=true
b.innerHTML='<h3>Risk and protective factors for cyber delinquency among Korean adolescents</h3><p>Using three waves of the Korean Children and Youth Panel Survey, I examined how self-reported cyber delinquency changed during middle school and how it related to six psychosocial factors.</p><p>Overall prevalence declined with age and was higher among boys. Aggression was positively associated with cyber delinquency, while life satisfaction, happiness and self-esteem were negatively associated with it. Of the three proposed mediators, only life satisfaction showed a significant indirect effect linking first-year aggression to third-year cyber delinquency.</p>'
q('#bachelor-ko').after(b);q('#mode-en').setAttribute('aria-controls','master-en bachelor-en')
for(let id of ['master-ko','bachelor-ko'])q('#'+id).lang='ko'
put('#mode-ko','국문 초록','Abstract (Korean)')
t('영문 요약','Summary (English)');t('영문 초록','Abstract (English)')
for(let id of ['ear','brain'])put('#abstract-'+id+' summary','초록 (영문 원문)','Abstract')
const project=(id,rows,caps,ref)=>{
 let s='#page-'+id+' ',box=q(s+'.evidence');box.append(box.firstElementChild)
 let targets=['#card-'+id+' .work-lead',s+'.yl-copy p',s+'.finding p',...[...box.children].map((_,i)=>s+'.evidence section:nth-child('+(i+1)+') p')]
 rows.forEach((a,i)=>put(targets[i],...a));caps.forEach((a,i)=>put('#cap-'+id+'-'+i,...a))
 if(ref){let a=link(ref[0]+' ↗','https://doi.org/'+ref[1]);a.className='ref9';box.firstElementChild.append(a)}
}
project('cell',[
['마우스 대뇌피질의 발달 단계와 세포 유형에 따라 두 유전자의 발현 분포를 비교했습니다.','I compared the expression of two genes across cell types and developmental stages in the mouse cortex.'],
['조직 수준에서 관찰되는 발현 상관은 세포 유형별 구성비의 영향을 받습니다. 두 유전자 사이의 상관을 해석하기 위해 발달 중인 대뇌피질에서 각 유전자를 발현하는 세포 집단을 비교했습니다.','Changes in cell composition can influence correlations in bulk tissue. To interpret the correlation between two genes, I examined which cell populations expressed each gene in the developing cortex.'],
['Gene A와 Gene B의 발현 신호는 일부 세포 군집에서 중첩됐습니다. Gene B는 Gene A의 신호가 뚜렷하지 않은 인접 군집에서도 검출됐습니다.','Gene A and Gene B showed overlapping expression in a subset of clusters. Gene B was also detectable in neighboring clusters with little apparent Gene A expression.'],
['마우스 대뇌피질의 배아기 및 출생 후 초기 단일세포 RNA 시퀀싱 데이터(GSE153164).','Single-cell RNA sequencing of the embryonic and early postnatal mouse cortex (GSE153164).'],
['동일한 저차원 임베딩에 발달 단계, 세포 유형, 유전자별 발현량을 각각 표시했습니다. 기준 유전자와의 발현 상관계수 부호에 따라 유전자군을 구분하고 시기별 발현 양상을 비교했습니다.','I mapped developmental stage, cell identity and expression onto the same embedding. I grouped genes by the sign of their correlation with the reference gene and compared their temporal profiles.'],
['군집 수준의 분포 중첩만으로 개별 세포의 공발현을 판단하기 어렵습니다. 발달 단계와 세포 유형을 구분해 두 전사체가 함께 검출된 세포의 비율을 비교할 필요가 있습니다.','Overlap at the cluster level does not establish co-expression in individual cells. A useful next step is to compare the fraction of cells expressing both genes within each stage and cell type.']
],[['세포별 발현 분포와 발달 단계별 히트맵. 파란색과 빨간색은 각각 기준 유전자와 양의 상관 및 음의 상관을 보인 유전자군입니다.','Single-cell expression maps and developmental heatmap. Blue and red denote genes positively and negatively correlated with the reference gene, respectively.']],['Di Bella DJ et al. Molecular logic of cellular diversification in the mouse cerebral cortex. Nature 595, 554–559 (2021).','10.1038/s41586-021-03670-5'])
project('atac',[
['성인 뇌 8개 영역에서 세포 분획별 염색질 접근성 피크를 비교했습니다.','I compared chromatin accessibility peaks across cell fractions in eight adult human brain regions.'],
['뇌 영역별 염색질 접근성 차이를 해석하려면 신경세포의 비율을 고려해야 합니다. 동일한 유전체 좌표에서 세포 분획 간 차이와 영역 간 차이를 구분해 살펴봤습니다.','The proportion of neurons varies across brain regions. I compared accessibility at matched genomic coordinates to distinguish differences between nuclear fractions from those between regions.'],
['여러 영역에서 접근성 피크가 동일한 위치에 관찰됐습니다. 인접한 두 후보 구간에서는 상대적으로 강한 신호를 보이는 피크의 위치가 시료에 따라 달랐습니다.','Several regions shared a peak at the same genomic position. At two adjacent candidate sites, the location of the stronger peak varied across samples.'],
['Fullard 등의 성인 뇌 14개 영역 중 8개 영역에서 분리한 NeuN 양성 및 음성 핵의 ATAC-seq 신호.','ATAC-seq profiles of NeuN-positive and NeuN-negative nuclei from eight of the 14 adult brain regions studied by Fullard and colleagues.'],
['영역별로 NeuN 양성·음성 분획의 신호를 대조한 뒤, 같은 분획에서 영역별 피크의 위치와 상대적 강도를 비교했습니다.','I first compared NeuN-positive and NeuN-negative tracks within each region, then examined peak positions and relative intensities across regions within each fraction.'],
['후보 구간의 접근성이 특정 뇌 영역에 특징적인지 평가하려면 생물학적 반복 간 변이와 시퀀싱 깊이를 고려한 정량 분석이 필요합니다. NeuN 음성 분획에는 여러 세포 유형이 포함됩니다.','Assessing regional specificity requires quantitative comparisons that account for sequencing depth and variation across donors. The NeuN-negative fraction also contains multiple cell types.']
],[['동일 유전체 좌표에서 정렬한 ATAC-seq 트랙. 음영은 분획별·영역별 피크 위치를 비교한 후보 구간입니다.','ATAC-seq tracks aligned to the same genomic coordinates. Shading marks candidate intervals compared across fractions and regions.']],['Fullard JF et al. An atlas of chromatin accessibility in the adult human brain. Genome Research 28, 1243–1252 (2018).','10.1101/gr.232488.117'])
project('species',[
['마우스·마카크·사람의 뇌 발달 과정에서 기준 유전자와의 발현 상관을 비교했습니다.','I compared developmental expression correlations in mouse, macaque and human brain samples.'],
['마우스에서 기준 유전자와 상관을 보이는 유전자가 영장류에서도 유사한 발현 양상을 보이는지 검토했습니다. 종마다 신경발생 시기와 출생 시점의 관계가 달라 발달 단계도 함께 고려했습니다.','I examined whether genes correlated with the reference gene in mice showed similar patterns in primates, taking into account differences in the timing of neurogenesis relative to birth.'],
['그림에 제시한 유전자군에서는 마우스에서 음의 상관이, 마카크와 사람에서 양의 상관이 더 많았습니다. 종 간 공통 유전자에서도 상관 방향이 일치하지 않는 사례가 관찰됐습니다.','Among the genes shown, negative correlations predominated in mice and positive correlations in macaques and humans. Some genes shared across species differed in the direction of correlation.'],
['마우스, 마카크, 사람의 발달 시기별 뇌 전사체 발현 자료.','Developmental brain transcriptome profiles from mice, macaques and humans.'],
['각 종에서 Gene A와 다른 유전자 간 발현 상관계수를 계산했습니다. 계수 순으로 정렬한 뒤 종 간 공통 유전자를 표시하고 상관 방향을 대조했습니다.','Within each species, I ranked genes by their expression correlation with Gene A, marked genes shared across lists and compared the signs of their correlations.'],
['분석에 포함된 발달 시기와 유전자 목록이 달라 관찰된 차이를 종 전체로 일반화하기 어렵습니다. 상동 유전자와 발달 단계를 대응시킨 뒤 상관의 크기와 불확실성을 비교해야 합니다.','The sampled ages and gene sets differ, limiting species-wide conclusions. Matching developmental stages and orthologs would allow a comparison of effect sizes and uncertainty.']
],[['마우스 · 분석 대상 유전자에서 음의 상관이 우세했습니다.','Mouse · Negative correlations predominated in the selected set.'],['마카크 · 양의 상관을 보인 유전자가 더 많았습니다.','Macaque · Most selected genes showed positive correlations.'],['사람 · 초록색은 종 간 공통 유전자를 나타냅니다.','Human · Green marks genes shared across species.']])
project('motif',[
['E2 인핸서의 전사인자 결합 모티프를 세 종에서 비교했습니다.','I compared a predicted transcription factor binding motif in the E2 enhancer across three species.'],
['마우스와 사람의 E2 인핸서에서 동일한 전사인자의 결합 부위로 예측된 서열이 어느 정도 보존되는지 평가했습니다.','I examined sequence conservation at a predicted transcription factor binding site shared by mouse and human E2 enhancers.'],
['Pparg::Rxra 후보 모티프의 15개 염기 중 첫 네 위치는 세 종에서 TTTG로 일치했습니다. 다섯 번째 위치에서는 마우스의 G와 두 영장류의 A가 구분됐습니다.','The first four bases of the 15-base Pparg::Rxra motif were TTTG in all three species. The fifth base was G in mouse and A in both primates.'],
['마우스와 사람의 E2 인핸서 모티프 지도 및 마우스·마카크·사람의 대응 서열.','Mouse and human E2 motif maps and corresponding sequences from mouse, macaque and human.'],
['두 모티프 지도에서 결합 후보의 상대적 위치와 간격을 비교한 뒤 Pparg::Rxra 후보 서열을 세 종에서 정렬해 염기별로 대조했습니다.','I compared the positions and spacing of predicted sites, then aligned the three candidate Pparg::Rxra sequences and examined each position.'],
['모티프 예측 결과만으로 전사인자의 실제 결합 여부를 알 수 없습니다. 관찰한 염기 차이가 인핸서 활성에 미치는 영향은 확인되지 않았습니다.','Motif predictions alone cannot establish transcription factor occupancy. The effect of the sequence difference on enhancer activity remains unknown.']
],[['E2 인핸서 내 전사인자별 예측 결합 위치.','Predicted transcription factor binding sites in E2.'],['Pparg::Rxra 후보 모티프 정렬. 다섯 번째 염기가 종 간 차이를 보입니다.','Alignment of candidate Pparg::Rxra motifs showing a difference at position five.']])
for(let [id,question,eng,body,translation,next,future] of [
['neuro','뉴런의 이동과 축삭 투사는 어떤 유전자에 의해 함께 조절될까?','Which genes coordinate neuronal migration and axon projection?','마우스 대뇌피질에서 LHX2 기능을 억제한 조건과 대조군의 전사체를 비교했습니다. 발현이 달라진 유전자 가운데 뉴런의 이동과 축삭 발달에 관여하는 유전자를 검토하며, 뉴런이 피질 내 특정 층에 자리 잡고 다른 영역과 연결되는 과정에 관심을 갖게 됐습니다.','I compared cortical transcriptomes from mice with reduced LHX2 activity and controls. Genes involved in migration and axon development drew my attention to how neurons reach a particular cortical layer and connect with distant targets.','발달 단계별로 상층 뉴런의 발현 양상을 비교해 이동 중에 나타나는 변화와 정착 이후의 변화를 구분하고 싶습니다. 특히 두 과정에서 공통으로 발현되는 유전자와 특정 시기에만 나타나는 유전자가 신경회로 형성에 어떻게 기여하는지 궁금합니다.','I want to follow upper-layer neurons across development to distinguish changes during migration from those that occur after neurons settle. I am particularly interested in how genes expressed throughout this period and those active only briefly contribute to circuit formation.'],
['regulate','같은 유전자가 뇌 영역마다 다른 시기에 발현되는 이유는 무엇일까?','Why does the timing of gene expression differ across brain regions?','성인 뇌의 염색질 접근성을 비교하면서 여러 영역에서 공통으로 관찰되는 피크와 시료별로 차이가 큰 구간을 확인했습니다. E2 인핸서에서는 같은 전사인자의 결합 부위로 예측된 서열도 종에 따라 일부 염기가 달랐습니다.','In adult brain samples I found shared accessibility peaks as well as sites that varied across samples. In the E2 enhancer, predicted sites for the same transcription factor differed in sequence across species.','발달 중 특정 세포에서 염색질이 열리는 시점과 주변 유전자의 발현이 증가하는 시점이 일치하는지 살펴보고 싶습니다. 유전자와의 거리, 세포 유형별 접근성, 발현 시점을 함께 고려해 후보 조절 영역의 근거를 구분하는 데 관심이 있습니다.','I want to compare when chromatin becomes accessible in a given cell type with when nearby genes increase in expression. Genomic distance, cell specificity and timing offer complementary evidence for evaluating candidate regulatory regions.'],
['omics','같은 조직 안에서 세포의 위치와 기능은 어떻게 연결될까?','How does a cell’s location relate to its function?','발달 중인 달팽이관에서 상피세포를 분류하고 Foxg1, Gata3와 함께 발현되는 유전자군을 분석했습니다. 단일세포 전사체에서 구분한 집단을 조직의 면역형광 영상과 대조하면서 각 집단의 공간적 분포를 해석했습니다.','I classified epithelial cells in the developing cochlea and analyzed genes co-expressed with Foxg1 and Gata3. Comparing single-cell profiles with immunofluorescence images helped me interpret where these populations were located in the tissue.','조직 전체의 발현 변화가 세포 구성비의 변화에서 비롯됐는지, 같은 유형의 세포 안에서 조절 상태가 달라졌는지 구분하고 싶습니다. 전사체와 염색질 접근성 자료를 통합하고 조직 영상에서 그 변화가 나타나는 위치를 확인하는 연구에 관심이 있습니다.','I want to distinguish shifts in cell composition from regulatory changes within a cell type. I am interested in combining gene expression and chromatin accessibility profiles with tissue images to locate those changes.'],
['bioai','비암호화 변이의 영향을 예측할 때 어떤 근거를 신뢰할 수 있을까?','How can we assess predictions about noncoding variants?','유전자 발현과 조직 영상을 함께 해석하며 서로 다른 자료가 같은 가설을 지지하는지 비교했습니다. 이후 AI 프로젝트에서 입력 조건에 따라 예측 결과가 달라지는 경험을 하면서 생물학적 예측의 신뢰도를 어떻게 평가할지 고민하게 됐습니다.','In my research, I compared expression data and tissue images to see whether they supported the same hypothesis. Later, seeing model predictions change with input conditions in AI projects made me curious about how to assess predictions in biology.','AlphaGenome을 활용해 뇌 발달 관련 유전자 주변의 비암호화 변이가 발현에 미칠 영향을 탐색할 계획입니다. 예측 방향과 공개 전사체·후성유전체에서 관찰되는 신호를 대조하고, 결과가 일치하지 않을 때는 조직과 발달 시기의 차이부터 검토하고 싶습니다.','I plan to use AlphaGenome to explore noncoding variants near genes involved in brain development. I would compare predicted effects with public transcriptomic and epigenomic evidence and examine tissue and developmental context when the results disagree.']
]){
let r=q('#page-'+id+' .ri-story');r.replaceChildren(el('h3','관심을 갖게 된 계기','Research background'),el('p',body,translation),el('h3',question,eng),el('p',next,future))
let lead=el('span',question,eng);lead.className='ri9';q('#card-'+id+' .work-copy').append(lead)
}
let lab=el('div');lab.className='review9'
lab.append(el('h3','18:00 · 첫날의 인사평가','6:00 PM · First-day performance review'),el('p','기획안에서는 하루 동안의 선택과 제출 기록을 다섯 항목으로 평가합니다. 평가 항목을 열면 해당 점수의 근거가 된 장면과 피드백을 확인할 수 있습니다.','The proposed review links five scores to the day’s decisions and submissions. Each entry leads back to the scene and feedback behind the score.'))
let dl=el('dl')
for(let [k,e,n] of [['업무 준비와 우선순위','Preparation and prioritization',15],['샘플·기록의 정확성','Sample and record accuracy',20],['실험 데이터 해석','Data interpretation',25],['동물실 관리와 인계','Animal facility care and handover',20],['협업과 최종 보고','Collaboration and reporting',20],['총 배점','Total possible',100]]){
 let row=el('div');row.append(el('dt',k,e),el('dd',n+'점',n+' pts'));dl.append(row)
}
let ex=el('details');ex.open=true;ex.append(el('summary','기획안 예시 · 실험 데이터 해석 20 / 25','Design example · Data interpretation 20 / 25'),el('p','이미지 B에서 겹쳐 있는 두 핵을 찾아 자동 계수 오류의 가능성을 짚었습니다. 다른 이미지에서도 같은 오류가 발생했는지 확인할 방법을 최종 보고에 덧붙이면 좋겠습니다.','You spotted two overlapping nuclei in image B and flagged a possible counting error. In your final report, explain how you would check the other images for the same error.'))
lab.append(dl,ex);q('#page-lab .caseDemo').after(lab)
let seven=q('#page-seven'),demo=el('div');demo.className='demo9'
let video=el('video');video.id='sda9';video.controls=true;video.playsInline=true;video.preload='none';video.poster='/assets/media/071b482aae261c78.jpg';video.src='/assets/seven-days.mp4'
demo.append(el('h3','팀 플레이 영상 · 뉴욕 도착','Team gameplay demo · Arrival in New York'),video)
let source9,click9=0
async function playFrom(time){
 const turn=++click9
 if(!video.src.startsWith('data:')&&!video.src.startsWith('blob:')&&!video.seekable.length){
  try{
   source9??=fetch(video.src).then(r=>{if(!r.ok)throw Error();return r.blob()}).then(v=>URL.createObjectURL(v))
   const src=await source9
   if(turn!==click9||seven.hidden||!q('#workReader').open)return
   video.src=src
  }catch{source9=null}
 }
 const seek=()=>{if(turn===click9)video.currentTime=time}
 if(video.readyState>=1)seek();else video.addEventListener('loadedmetadata',seek,{once:true})
 video.play().catch(()=>{});video.scrollIntoView({block:'center'})
}
let frames=el('div')
for(let [time,k,e,u] of [[6,'맨해튼 거리','Manhattan','/assets/media/bd53f3dd229d3eac.jpg'],[20,'입국 심사','Immigration','/assets/media/3202136898df9ecf.jpg'],[32,'수하물 찾기','Baggage claim','/assets/media/7c3a718529970971.jpg']]){
let btn=el('button'),im=el('img');im.src=u;im.alt='';im.loading='lazy';btn.append(im,el('span',k,e));btn.onclick=()=>playFrom(time);frames.append(btn)}
demo.append(frames,link(t('팀 공개 시연 자료 · 이태인 ↗','Team demo courtesy of Taein Lee ↗'),'https://github.com/leetin234/seven-days-away-showcase'),el('h3','내 작업 · Day 3 호텔 조식당 그래픽과 UI','My contribution · Day 3 breakfast room graphics and UI'))
seven.querySelector(':scope>.pickers').before(demo)
new MutationObserver(()=>{if(seven.hidden||!q('#workReader').open)video.pause()}).observe(q('#workReader'),{attributes:true,subtree:true,attributeFilter:['hidden','open']})
Object.assign(d,{'어학':'Language proficiency','자격증 및 어학':'Certifications and language proficiency','7개 분야 · 기술을 익힌 과정과 활용 사례':'Seven areas of expertise and how I use them','교육 중':'In progress','소프트웨어 개발 및 AI':'Software development and AI','논문 상세보기':'View thesis','연구 상세보기':'View study','연구 경험':'Research experience','앞으로의 관심':'Future directions','프로젝트 개요':'Overview','나의 웹사이트 만들기':'Building Yongjin’s Lab','자기소개':'About me','제작 과정':'Development process','이태인 · 최형익　퀘스트, 스토리, 게임 기능':'Taein Lee and Hyeongik Choi · Quests, narrative and gameplay','메이킹 필름':'Behind the Scenes','메이킹 필름 재생, 2분 31초':'Play the behind-the-scenes video (2:31)','AI LP 메이킹 필름':'Behind the Scenes: AI LP','제작 과정 · 75초':'Behind the Scenes: Yongjin’s Lab · 75s','담당 역할':'My role','고찰':'Discussion','분석 데이터':'Data sources','직접 수행한 분석':'My analysis','분석 배경과 목적':'Background and objective','주요 결과':'Key findings','세부 설명':'Project details','연구 프로젝트':'Research projects','개발 프로젝트':'Software projects','사용 기술':'Tools and technologies','시연 화면':'Project walkthrough','영문 초록':'Abstract (English)','석사 학위논문':'Master’s thesis','학사 학위논문':'Undergraduate thesis','원숭이':'Macaque','그래픽과 UI를 맡아 호텔 조식당의 가구 배치와 안내 화면을 설계했습니다.':'I designed the furniture layout and on-screen guidance for the hotel breakfast room.','팀 구성':'Team credits','공간 설계와 검수':'Layout design and review'})
const aim=el('section')
aim.style.cssText='margin:14px 0 20px;padding:0 0 16px;border-bottom:1px solid var(--rule);word-break:keep-all;overflow-wrap:anywhere'
const title=el('h3','뇌 발달 단계별 유전자 조절 네트워크 탐색','Exploring gene regulatory networks across brain development')
title.style.cssText='font:700 19px/1.45 var(--family);margin:0 0 8px;color:var(--accent)'
const text=el('p','뇌 발달 단계에 따라 유전자 발현이 달라지는 이유를 알아보고자 전사체와 염색질 접근성 자료를 함께 분석했습니다. 발달 시기와 세포 유형별 발현 양상, 종 간 서열 보존성을 비교해 후보 인핸서를 선별하고, 발현을 조절할 상위 전사인자와 그 영향을 받을 하위 표적 유전자 후보를 찾는 것이 목표였습니다.','I combined transcriptomic and chromatin accessibility data to explore how gene expression changes during brain development. My goal was to screen candidate enhancers and identify potential upstream transcription factors and downstream target genes by comparing expression across stages and cell types and examining sequence conservation across species.')
text.style.cssText='font:400 15.5px/1.72 var(--family);margin:0'
aim.append(title,text);q('#research .work-index').after(aim)
for(const [id,k,e] of [
['cell','발달 중인 마우스 대뇌피질에서 기준 유전자와 발현이 함께 변하는 하위 표적 후보를 탐색했습니다. 조직의 세포 구성 변화가 상관관계에 미치는 영향을 구분하기 위해 세포 유형과 발달 단계별 발현 분포를 비교했습니다.','I examined genes whose expression tracked the reference gene in the developing mouse cortex as potential downstream targets. I compared expression across cell types and stages to assess how cell composition might influence these correlations.'],
['atac','인핸서 후보를 선별할 때 뇌 영역과 세포 유형에 따른 접근성 차이를 고려하고자 했습니다. 성인 뇌의 NeuN 양성·음성 분획을 비교해 여러 영역에서 공통으로 열린 구간과 시료별 차이가 있는 구간을 구분했습니다.','To screen candidate enhancers, I examined how accessibility varied across brain regions and cell fractions. I compared NeuN-positive and NeuN-negative nuclei in the adult brain to distinguish shared accessible regions from sites with variable signals.'],
['species','마우스에서 찾은 공발현 후보 중 영장류에서도 기준 유전자와 유사한 관계를 보이는 유전자를 탐색했습니다. 종마다 신경발생 시기가 달라 발달 단계에 따른 발현 변화와 상관 방향을 함께 비교했습니다.','I asked which genes co-expressed with the reference gene in mice showed similar associations in primates. I compared developmental expression patterns and correlation signs in the context of species differences in neurogenesis timing.'],
['motif','E2 인핸서에 결합할 가능성이 있는 상위 전사인자 후보를 탐색했습니다. 마우스와 사람의 모티프 지도를 비교한 뒤 마카크 서열을 포함해 예측 결합 부위의 보존성을 검토했습니다.','I examined potential upstream transcription factors that might bind the E2 enhancer. I compared mouse and human motif maps and included macaque sequences to assess conservation at predicted binding sites.']
])put('#page-'+id+' .yl-copy p',k,e)
put('#page-atac .evidence section:last-child p','성인 뇌의 접근성 자료는 후보 구간의 조직 특성을 해석하는 참고 자료입니다. 해당 구간이 발달 중 인핸서로 기능하는지 판단하려면 같은 발달 시기와 세포 유형에서 접근성과 표적 유전자 발현을 함께 확인해야 합니다.','Adult brain accessibility provides context for interpreting these regions. Assessing their potential as developmental enhancers requires accessibility and target gene expression data matched by developmental stage and cell type.')
put('#page-cell .evidence section:last-child p','일부 군집에서 발현이 중첩돼도 같은 세포에서 두 유전자가 함께 발현된다고 단정할 수 없습니다. 공발현은 하위 표적 후보를 좁히는 근거이며 조절 방향이나 직접적인 인과관계는 확인되지 않았습니다.','Overlapping expression across clusters does not establish co-expression within individual cells. Co-expression helps prioritize potential targets but cannot establish regulatory direction or direct causation.')
put('#page-alpha .work-query','앞선 분석에서 살펴본 후보 인핸서의 서열 변이가 뇌 발달 관련 유전자의 발현에 어떤 영향을 미칠지 AlphaGenome으로 예측할 계획입니다.','I plan to use AlphaGenome to explore how variants in candidate enhancers might affect the expression of genes involved in brain development.')
for(let [id,authors,paper,journal,pages] of [
['cell','Di Bella, D. J., Habibi, E., Stickels, R. R., Scalia, G., Brown, J., Yadollahpour, P., Yang, S. M., Abbate, C., Biancalani, T., Macosko, E. Z., Chen, F., Regev, A., & Arlotta, P. (2021).','Molecular logic of cellular diversification in the mouse cerebral cortex.','Nature, 595','(7868), 554–559.'],
['atac','Fullard, J. F., Hauberg, M. E., Bendl, J., Egervari, G., Cirnaru, M.-D., Reach, S. M., Motl, J., Ehrlich, M. E., Hurd, Y. L., & Roussos, P. (2018).','An atlas of chromatin accessibility in the adult human brain.','Genome Research, 28','(8), 1243–1252.']]){
 const a=q('#page-'+id+' .ref9'),r=el('div'),i=el('i')
 i.textContent=journal;r.lang='en';r.style.cssText='font:400 14px/1.6 var(--family);margin-top:7px;padding-left:1.5em;text-indent:-1.5em;word-break:normal;overflow-wrap:anywhere'
 a.before(el('h3','참고문헌','Reference'),r);r.previousElementSibling.style.marginTop='14px';a.textContent=a.href;a.style.cssText='display:inline;margin:0;font:inherit';r.append(authors+' '+paper+' ',i,pages+' ',a)
}
})()
