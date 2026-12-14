import {normalize,placeLabel,findPlaces,resolvePlace,distanceKm,radiusMatch} from './geo.mjs';
const form=document.querySelector('#job-search');
const cards=[...document.querySelectorAll('.job-card')],count=document.querySelector('#result-count'),empty=document.querySelector('#no-results');
const originInput=form.elements.origin,status=document.querySelector('#radius-status'),suggestions=document.querySelector('#place-suggestions');
let places=[],loadFailed=false,loaded=false;
const searchable=new Map(cards.map(card=>[card,normalize(card.textContent)]));
const allowed=['q','location','field','type','remote','origin','radius'];
function fromUrl(){const params=new URLSearchParams(location.search);for(const key of allowed)form.elements[key].value=params.get(key)||'';form.elements.includeRemote.checked=params.get('includeRemote')!=='0';}
function filter(update=true){
 const data=new FormData(form),radius=Number(data.get('radius')),active=radius>0,origin=resolvePlace(places,originInput.value),q=normalize(data.get('q'));
 const valid=!active||Boolean(origin),includeRemote=form.elements.includeRemote.checked;
 status.textContent=!active?'':!loaded?(loadFailed?'Ortsdaten konnten nicht geladen werden. Bitte neu laden oder „Ohne Umkreis“ wählen.':'Ortsdaten werden geladen …'):!origin?'Bitte einen eindeutigen Ort aus den Vorschlägen auswählen.':`Ausgangspunkt: ${placeLabel(origin)} · ${radius} km Luftlinie.`;
 originInput.setAttribute('aria-invalid',String(active&&loaded&&!origin));
 let total=0,unknown=0;
 for(const card of cards){
  const other=(!q||searchable.get(card).includes(q))&&['location','field','type','remote'].every(k=>!data.get(k)||card.dataset[k]===data.get(k));
  const target=card.dataset.lat!==''&&card.dataset.lon!==''?[Number(card.dataset.lat),Number(card.dataset.lon)]:null;
  const remote=card.dataset.remote==='Remote';
  if(active&&other&&!remote&&!target)unknown++;
  const show=other&&valid&&(!active||radiusMatch([origin[3],origin[4]],target,radius,remote,includeRemote));
  card.hidden=!show;if(show)total++;
  const label=card.querySelector('.job-distance');label.hidden=!active||!show;
  if(active&&show)label.textContent=remote?'Deutschlandweit remote':`ca. ${distanceKm([origin[3],origin[4]],target).toLocaleString('de-DE',{maximumFractionDigits:1})} km Luftlinie`;
 }
 if(active&&valid&&unknown)status.textContent+=` ${unknown} Stelle(n) ohne Standortkoordinaten werden bei aktiver Umkreissuche nicht angezeigt.`;
 count.textContent=valid?total+' '+(total===1?'Stelle':'Stellen'):'Bitte Ausgangsort auswählen';empty.hidden=!valid||total!==0;
 if(update){const params=new URLSearchParams();for(const key of allowed){const value=data.get(key);if(value)params.set(key,value);}if(!includeRemote)params.set('includeRemote','0');history.replaceState(null,'',location.pathname+(params.size?'?'+params:''));}
}
function suggest(){suggestions.replaceChildren();for(const place of findPlaces(places,originInput.value)){const option=document.createElement('option');option.value=placeLabel(place);suggestions.append(option);}}
form.addEventListener('submit',e=>{e.preventDefault();filter();if(form.elements.radius.value&&!resolvePlace(places,originInput.value))originInput.focus();});
form.addEventListener('change',()=>filter());form.elements.q.addEventListener('input',()=>filter());originInput.addEventListener('input',()=>{suggest();filter();});
form.addEventListener('reset',()=>setTimeout(()=>{suggestions.replaceChildren();filter();},0));
window.addEventListener('popstate',()=>{fromUrl();suggest();filter(false);});
fromUrl();filter(false);
fetch(new URL('./places-de.json',import.meta.url)).then(r=>{if(!r.ok)throw Error();return r.json();}).then(data=>{places=data;loaded=true;suggest();filter(false);}).catch(()=>{loadFailed=true;filter(false);});
