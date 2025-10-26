const levels = {
  1: { name: 'Colors', items: [
    {icon:'🔴',label:'Red',sound:'Red color'},
    {icon:'🔵',label:'Blue',sound:'Blue color'},
    {icon:'🟢',label:'Green',sound:'Green color'},
    {icon:'🟡',label:'Yellow',sound:'Yellow color'},
    {icon:'🟣',label:'Purple',sound:'Purple color'},
    {icon:'🟠',label:'Orange',sound:'Orange color'}
  ]},
  2: { name: 'Shapes', items: [
    {icon:'⭐',label:'Star',sound:'Star shape'},
    {icon:'❤️',label:'Heart',sound:'Heart shape'},
    {icon:'⬛',label:'Square',sound:'Square shape'},
    {icon:'🔺',label:'Triangle',sound:'Triangle shape'},
    {icon:'⚪',label:'Circle',sound:'Circle shape'},
    {icon:'💎',label:'Diamond',sound:'Diamond shape'}
  ]},
  3: { name: 'Letters & Numbers', items: [
    {icon:'A',label:'Letter A',sound:'Letter A for Apple'},
    {icon:'B',label:'Letter B',sound:'Letter B for Ball'},
    {icon:'1',label:'Number 1',sound:'Number One'},
    {icon:'2',label:'Number 2',sound:'Number Two'},
    {icon:'C',label:'Letter C',sound:'Letter C for Cat'},
    {icon:'3',label:'Number 3',sound:'Number Three'}
  ]},
  4: { name: 'Animals', items: [
    {icon:'🐱',label:'Cat',sound:'Cat, Meow'},
    {icon:'🐶',label:'Dog',sound:'Dog, Woof Woof'},
    {icon:'🐰',label:'Rabbit',sound:'Rabbit'},
    {icon:'🐘',label:'Elephant',sound:'Elephant'},
    {icon:'🦁',label:'Lion',sound:'Lion, Roar'},
    {icon:'🐸',label:'Frog',sound:'Frog, Ribbit'}
  ]},
  5: { name: 'Mixed Content', items: [
    {icon:'🍎',label:'Apple',sound:'Apple fruit'},
    {icon:'🌟',label:'Star',sound:'Shining star'},
    {icon:'🎈',label:'Balloon',sound:'Balloon'},
    {icon:'🚗',label:'Car',sound:'Car, Beep Beep'},
    {icon:'🏠',label:'House',sound:'House'},
    {icon:'🎵',label:'Music',sound:'Music note'}
  ]}
};

let currentLevel = 1, flippedTiles = [], matchedPairs = 0, totalStars = 0, canFlip = true;
const praises = ['Excellent!', 'Great Job!', 'Well Done!', 'Amazing!', 'Fantastic!', 'Perfect!'];

function speak(text){ console.log('🔊 '+text); }
function showPraise(text){
  const p=document.getElementById('praise');
  p.textContent=text; p.classList.add('show');
  setTimeout(()=>p.classList.remove('show'),1000);
}

function startLevel(level){
  currentLevel=level; matchedPairs=0; flippedTiles=[];
  document.getElementById('currentLevel').textContent=levels[level].name;
  document.getElementById('matches').textContent='0';
  document.getElementById('levelSelector').style.display='none';
  document.getElementById('gameBoard').classList.add('active');
  createTiles(level); speak('Starting level '+levels[level].name);
}

function createTiles(level){
  const c=document.getElementById('tilesContainer');
  c.innerHTML='';
  const tiles=[...levels[level].items,...levels[level].items];
  tiles.sort(()=>Math.random()-0.5);
  tiles.forEach((item,i)=>{
    const t=document.createElement('div');
    t.className='tile';
    t.dataset.icon=item.icon; t.dataset.label=item.label; t.dataset.sound=item.sound;
    t.innerHTML='<div class="tile-back">❓</div>';
    t.onclick=()=>flipTile(t);
    c.appendChild(t);
  });
}

function flipTile(tile){
  if(!canFlip||tile.classList.contains('flipped')||tile.classList.contains('matched'))return;
  tile.classList.add('flipped');
  tile.innerHTML=`<div>${tile.dataset.icon}</div><div class="tile-label">${tile.dataset.label}</div>`;
  speak(tile.dataset.sound); flippedTiles.push(tile);
  if(flippedTiles.length===2){ canFlip=false; checkMatch(); }
}

function checkMatch(){
  const[t1,t2]=flippedTiles;
  if(t1.dataset.icon===t2.dataset.icon){
    setTimeout(()=>{
      t1.classList.add('matched'); t2.classList.add('matched'); matchedPairs++;
      document.getElementById('matches').textContent=matchedPairs;
      const praise=praises[Math.floor(Math.random()*praises.length)];
      showPraise(praise); speak(praise);
      flippedTiles=[]; canFlip=true;
      if(matchedPairs===levels[currentLevel].items.length)setTimeout(completeLevel,500);
    },500);
  }else{
    setTimeout(()=>{
      t1.classList.add('wrong'); t2.classList.add('wrong');
      setTimeout(()=>{
        t1.classList.remove('flipped','wrong');
        t2.classList.remove('flipped','wrong');
        t1.innerHTML='<div class="tile-back">❓</div>';
        t2.innerHTML='<div class="tile-back">❓</div>';
        flippedTiles=[]; canFlip=true;
      },500);
    },800);
  }
}

function completeLevel(){
  totalStars+=3;
  document.getElementById('stars').textContent='⭐ '+totalStars;
  document.getElementById('celebration').classList.add('show');
  speak('Congratulations! Level completed successfully!');
}

function nextLevel(){
  document.getElementById('celebration').classList.remove('show');
  if(currentLevel<5)startLevel(currentLevel+1);
  else{ speak('Congratulations! You have completed all levels!'); backToMenu(); }
}

function restartLevel(){ startLevel(currentLevel); }
function backToMenu(){
  document.getElementById('celebration').classList.remove('show');
  document.getElementById('gameBoard').classList.remove('active');
  document.getElementById('levelSelector').style.display='block';
  speak('Please select a level');
}
