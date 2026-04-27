const state={goal:'corporate',photo:null,analysis:null};

function go(id){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0,0);
}

function setGoal(e,goal){
  state.goal=goal;
  document.querySelectorAll('.choice').forEach(b=>b.classList.remove('active'));
  e.currentTarget.classList.add('active');
}

function handlePhoto(e){
  const file=e.target.files[0];
  if(!file)return;
  const url=URL.createObjectURL(file);
  state.photo=url;
  const p=document.getElementById('uploadPreview');
  p.src=url;
  p.style.display='block';
  document.getElementById('dropText').style.display='none';
  document.getElementById('analyzeBtn').classList.remove('disabled');
}

function startAnalysis(){
  if(!state.photo)return;
  document.getElementById('scanImage').src=state.photo;
  go('analysis');

  const copy=[
    'Detecting face structure.',
    'Estimating face proportions.',
    'Running rule engine.',
    'Building visual board.',
    'Preparing booking path.'
  ];
  let i=0;
  const el=document.getElementById('analysisCopy');
  const t=setInterval(()=>{i++;el.textContent=copy[i%copy.length]},700);

  setTimeout(()=>{
    clearInterval(t);
    state.analysis = LooxRules.inferFaceProxy(state.photo);
    populateResults();
    go('results');
  },3900);
}

function populateResults(){
  const rec=LooxRules.getRecommendation(state.goal);
  document.getElementById('resultTitle').textContent=rec.title;
  document.getElementById('resultIntro').textContent=rec.intro;
  document.getElementById('faceShape').textContent=state.analysis.faceShape;
  document.getElementById('hairDirection').textContent=rec.hairDirection;
  document.getElementById('frameLogic').textContent=rec.frameLogic;
  document.getElementById('paletteName').textContent=rec.paletteName;
  document.getElementById('bookingCopy').textContent=rec.booking;
  document.getElementById('packTitle').textContent=rec.pack;
  document.getElementById('packCopy').textContent=rec.packCopy;

  const params=document.getElementById('paramList');
  params.innerHTML = state.analysis.parameters.map(p=>`<li>${p}</li>`).join('');

  const swatches=document.getElementById('swatches');
  swatches.innerHTML = rec.colors.map(c=>`<span style="background:${c}"></span>`).join('');

  ['faceBoardImg','h1','h2','h3','h4','h5','h6','g1','g2','g3','c1','c2','c3'].forEach(id=>{
    const el=document.getElementById(id);
    if(el) el.src=state.photo;
  });

  setTimeout(drawLandmarkMock, 100);
}

function drawLandmarkMock(){
  const canvas=document.getElementById('landmarkCanvas');
  const board=document.querySelector('.face-board');
  if(!canvas || !board) return;
  canvas.width=board.clientWidth;
  canvas.height=board.clientHeight;
  const ctx=canvas.getContext('2d');
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.strokeStyle='rgba(255,255,255,.75)';
  ctx.lineWidth=2;
  ctx.fillStyle='rgba(201,170,104,.95)';

  const points=[
    [0.50,0.18],[0.36,0.28],[0.64,0.28],[0.33,0.42],[0.67,0.42],
    [0.50,0.50],[0.38,0.62],[0.62,0.62],[0.50,0.78]
  ];

  points.forEach(([x,y])=>{
    ctx.beginPath();
    ctx.arc(x*canvas.width,y*canvas.height,4,0,Math.PI*2);
    ctx.fill();
  });

  const lines=[[0,1],[0,2],[1,3],[2,4],[3,5],[4,5],[5,6],[5,7],[6,8],[7,8]];
  lines.forEach(([a,b])=>{
    ctx.beginPath();
    ctx.moveTo(points[a][0]*canvas.width,points[a][1]*canvas.height);
    ctx.lineTo(points[b][0]*canvas.width,points[b][1]*canvas.height);
    ctx.stroke();
  });
}

function openBooking(){
  const query = encodeURIComponent('barber fade haircut');
  window.open(`https://www.treatwell.de/orte/behandlung-haarschnitt/?q=${query}`,'_blank');
}

window.addEventListener('resize', drawLandmarkMock);