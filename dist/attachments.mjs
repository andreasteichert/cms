export const MAX_BYTES=10*1024*1024;
export function addAttachments(existing,incoming){
 const files=[...existing],errors=[];
 for(const file of incoming){
  if(!/\.(pdf|docx|jpe?g|png)$/i.test(file.name)){errors.push(file.name+': Dateityp nicht unterstützt.');continue;}
  if(file.size===0){errors.push(file.name+': Die Datei ist leer.');continue;}
  if(files.some(f=>f.name===file.name&&f.size===file.size&&f.lastModified===file.lastModified))continue;
  if(files.length>=3){errors.push('Es sind maximal 3 Dateien möglich.');continue;}
  if(files.reduce((sum,f)=>sum+f.size,0)+file.size>MAX_BYTES){errors.push(file.name+': Die Gesamtgröße würde 10 MB überschreiten.');continue;}
  files.push(file);
 }
 return {files,errors};
}
