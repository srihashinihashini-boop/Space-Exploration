const P=[
['Mercury','#cfc6bb','#6e655c','4,879 km','59 Earth days','88 days','0','167 °C',.38,'With almost no atmosphere, it swings from 430 °C in daylight to −180 °C at night.'],
['Venus','#f2d9a0','#a8662f','12,104 km','243 Earth days','225 days','0','464 °C',.91,'Hotter than Mercury because of its thick carbon dioxide air. It also spins backward.'],
['Earth','#7fc4ff','#1c5fb0','12,742 km','24 hours','365 days','1','15 °C',1,'The only world known to have life. About 71% of its surface is ocean.'],
['Mars','#ff9a6b','#8e3a1c','6,779 km','24.6 hours','687 days','2','−65 °C',.38,'Home to Olympus Mons, a volcano about 22 km tall and the tallest in the solar system.'],
['Jupiter','#f0d2a8','#a0693c','139,820 km','9.9 hours','11.9 years','95+','−110 °C',2.53,'Its Great Red Spot is a storm wider than Earth that has raged for centuries.'],
['Saturn','#f3e2b0','#b08d4f','116,460 km','10.6 hours','29.4 years','145+','−140 °C',1.07,'Its rings are mostly water ice, and the planet is light enough to float in a big enough bathtub.'],
['Uranus','#bff3f0','#3f9aa6','50,724 km','17.2 hours','84 years','28','−195 °C',.89,'Rolls around the Sun on its side, tilted 98 degrees.'],
['Neptune','#8fb4ff','#2438a8','49,244 km','16.1 hours','165 years','16','−200 °C',1.14,'Has the fastest winds known on any planet, up to about 2,000 km/h.']];
$('#chips').innerHTML=P.map((p,i)=>`<button class="chip" data-i="${i}"><i class="sp" style="--c1:${p[1]};--c2:${p[2]}"></i>${p[0]}</button>`).join('');
function show(i){const p=P[i];$$('.chip').forEach((c,j)=>c.classList.toggle('on',j==i));
 $('#pd').innerHTML=`<div class="pv"><div class="sp big${p[0]=='Saturn'?' ring':''}" style="--c1:${p[1]};--c2:${p[2]}"></div></div><div><h3>${p[0]}</h3><p>${p[9]}</p><div class="st">`+[['Diameter',p[3]],['Day length',p[4]],['Year length',p[5]],['Moons',p[6]],['Average temperature',p[7]],['Surface gravity',p[8]+' × Earth']].map(x=>`<div><small>${x[0]}</small>${x[1]}</div>`).join('')+`</div><label class="wt">Your weight in kg<input id="kg" type="number" min="1" max="300" value="60"></label><p class="wr" id="wr"></p></div>`;
 const u=()=>$('#wr').textContent=`On ${p[0]} you would weigh ${(($('#kg').value||0)*p[8]).toFixed(1)} kg.`;$('#kg').oninput=u;u()}
$('#chips').onclick=e=>{const b=e.target.closest('.chip');b&&show(b.dataset.i)};show(3);
