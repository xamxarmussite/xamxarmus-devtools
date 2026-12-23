import QRCode from 'qrcode'
export function convert(i:number,s:string,reverse=false):string {
 switch(i){
 case 0:return JSON.stringify(JSON.parse(s),null,reverse?0:2)
 case 1:return reverse?new TextDecoder('utf8',{fatal:true}).decode(Uint8Array.from(atob(s),c=>c.charCodeAt(0))):btoa(Array.from(new TextEncoder().encode(s),b=>String.fromCharCode(b)).join(''))
 case 2:return reverse?decodeURIComponent(s):encodeURIComponent(s)
 case 3:return crypto.randomUUID()
 case 4:return Array.from(crypto.getRandomValues(new Uint8Array(24)),b=>'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'[b%64]).join('')
 case 6:{
 const a=s.trim().replace(/^#/,'')
 if(!reverse&&/^[a-f0-9]{6}$/i.test(a))return a.match(/../g)!.map(x=>parseInt(x,16)).join(', ')
 if(reverse&&/^\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}$/.test(a)&&a.split(',').every(x=>+x<256))return '#'+a.split(',').map(x=>(+x).toString(16).padStart(2,'0')).join('')
 break}
 case 7:return reverse?s.toLowerCase():s.toUpperCase()
 case 8:return String(s.match(/\S+/gu)?.length??0)
 case 9:if(reverse&&/^\d{4}-\d\d-\d\dT.*Z$/.test(s)&&Number.isFinite(Date.parse(s)))return String(Date.parse(s)/1000)
 if(!reverse&&/^-?\d+(\.\d+)?$/.test(s))return new Date(Number(s)*1000).toISOString()
 }
 throw Error('Invalid input')
}
export function qr(s:string){return QRCode.toDataURL(s,{width:360,margin:4})}
