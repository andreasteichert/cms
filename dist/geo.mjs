export const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ß/g,'ss').trim();

export const placeLabel=p=>p[0]+' '+p[1]+(p[2]?' ('+p[2]+')':'');
const indexes=new WeakMap();
function index(rows){
 if(indexes.has(rows))return indexes.get(rows);
 const lookup=new Map(),entries=[];
 for(const p of rows){
  const name=normalize(p[1]),key=p[0]+' '+name;
  entries.push({key,name,p});
  for(const k of new Set([key,name,p[0],normalize(placeLabel(p))]))lookup.set(k,lookup.has(k)?null:p);
 }
 const result={lookup,entries};indexes.set(rows,result);return result;
}
export function findPlaces(rows,query){
 const q=normalize(query);if(q.length<2)return [];
 const first=[],other=[];
 for(const {key,name,p} of index(rows).entries){
  if(name.startsWith(q)||key.startsWith(q))first.push(p);
  else if(other.length<12&&key.includes(q))other.push(p);
  if(first.length>=12)break;
 }
 return first.concat(other).slice(0,12);
}
export function resolvePlace(rows,query){return index(rows).lookup.get(normalize(query))||null;}
export function distanceKm(a,b){
 if(![...a,...b].every(Number.isFinite)||a.length!==2||b.length!==2||Math.abs(a[0])>90||Math.abs(b[0])>90||Math.abs(a[1])>180||Math.abs(b[1])>180)return null;
 const rad=n=>n*Math.PI/180,dl=rad(b[0]-a[0]),dn=rad(b[1]-a[1]);
 const h=Math.sin(dl/2)**2+Math.cos(rad(a[0]))*Math.cos(rad(b[0]))*Math.sin(dn/2)**2;
 return 6371.0088*2*Math.atan2(Math.sqrt(Math.min(1,h)),Math.sqrt(Math.max(0,1-h)));
}
export function radiusMatch(origin,target,radius,remote,includeRemote){if(remote)return includeRemote;const km=target?distanceKm(origin,target):null;return km!==null&&km<=radius;}
