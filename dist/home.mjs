import {findPlaces,placeLabel} from './geo.mjs';
const form=document.querySelector('.finder form'),place=form.elements.origin,list=document.querySelector('#orte');
let places=[];
function suggest(){
 list.replaceChildren(...findPlaces(places,place.value).map(p=>new Option(placeLabel(p),placeLabel(p))));
}
place.addEventListener('focus',async()=>{try{places=await (await fetch(new URL('./places-de.json',import.meta.url))).json();suggest()}catch{}},{once:true});
place.addEventListener('input',suggest);
form.addEventListener('submit',e=>{
 e.preventDefault();
 const params=new URLSearchParams(new FormData(form));
 if(!place.value.trim())params.delete('radius');
 for(const k of ['q','origin','radius'])if(!params.get(k)?.trim())params.delete(k);
 location.assign(form.action+(params.size?'?'+params:''));
});
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('arrive');observer.unobserve(e.target)}}));
 document.querySelectorAll('.profiles article,.openings a,.talk>img,.about-copy').forEach(el=>observer.observe(el));
}
