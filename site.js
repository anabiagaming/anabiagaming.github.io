// the wheel at the top rolls to the flag as the page scrolls
const root=document.documentElement,race=document.querySelector('.race');let queued=false;
function roll(){queued=false;const far=root.scrollHeight-innerHeight;race.style.setProperty('--p',far>0?Math.min(1,Math.max(0,scrollY/far)):0);race.style.setProperty('--turns',(innerWidth-92)/20*57.3+'deg')}
const ask=()=>{if(!queued){queued=true;requestAnimationFrame(roll)}};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);roll();
// choosing a racer shows them and their power
const $=id=>document.getElementById(id);
document.querySelectorAll('input[name=racer]').forEach(i=>{const show=()=>{const d=i.dataset;$('pic').src='racer'+i.value+'.webp';$('pic').alt=d.name+' balancing on a wheel';$('name').textContent=d.name;$('power').textContent=d.power;$('text').textContent=d.text};i.addEventListener('change',show);if(i.checked)show()});
