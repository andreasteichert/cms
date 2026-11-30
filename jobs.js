(()=>{
const form=document.querySelector('#job-search');if(!form)return;
const cards=[...document.querySelectorAll('.job-card')], count=document.querySelector('#result-count'), empty=document.querySelector('#no-results');
const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function filter(update=true){const data=new FormData(form),q=normalize(data.get('q').trim());let total=0;for(const card of cards){const show=(!q||normalize(card.textContent).includes(q))&&['location','field','type','remote'].every(k=>!data.get(k)||card.dataset[k]===data.get(k));card.hidden=!show;if(show)total++;}count.textContent=total+' '+(total===1?'Stelle':'Stellen');empty.hidden=total!==0;if(update){const params=new URLSearchParams();for(const [k,v]of data)if(v)params.set(k,v);history.replaceState(null,'',location.pathname+(params.size?'?'+params:''));}}
for(const [key,value]of new URLSearchParams(location.search)){if(form.elements[key])form.elements[key].value=value;}
form.addEventListener('submit',e=>{e.preventDefault();filter();});form.addEventListener('change',()=>filter());form.querySelector('[name=q]').addEventListener('input',()=>filter());form.addEventListener('reset',()=>setTimeout(()=>filter(),0));window.addEventListener('popstate',()=>{form.reset();for(const[k,v]of new URLSearchParams(location.search))if(form.elements[k])form.elements[k].value=v;filter(false);});filter(false);
})();
