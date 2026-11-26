// Random source adapters and discrete sampling. No third-party code.
export const UINT32_RANGE=2**32;
export function seedHash(s){let h=2166136261;for(const c of String(s)){h=Math.imul(h^c.codePointAt(0),16777619)}return h>>>0}
export function seededWords(seed){let a=seedHash(seed);return()=>{a=(a+0x6d2b79f5)>>>0;let t=Math.imul(a^(a>>>15),a|1);t^=t+Math.imul(t^(t>>>7),t|61);return(t^(t>>>14))>>>0}}
export function uniformInt(next, max, trace=[]){if(!Number.isInteger(max)||max<1||max>UINT32_RANGE)throw Error("无效的随机数范围");const limit=UINT32_RANGE-UINT32_RANGE%max;for(let i=0;i<500;i++){let n=next();if(!Number.isInteger(n)||n<0||n>=UINT32_RANGE)throw Error("无效的随机样本");trace.push(n);if(n<limit)return n%max}throw Error("抽样失败，请重试")}
export function weightedPick(items,next,trace=[]){if(!items.length)throw Error("没有可抽取选项");const total=items.reduce((a,x)=>a+x.weight,0),ticket=uniformInt(next,total,trace)+1;let edge=0;for(let i=0;i<items.length;i++){edge+=items[i].weight;if(ticket<=edge)return{item:items[i],index:i,ticket,total}}throw Error("权重错误")}
export function shuffle(items,next,trace=[]){const arr=items.slice();for(let i=arr.length-1;i>0;i--){const j=uniformInt(next,i+1,trace);[arr[i],arr[j]]=[arr[j],arr[i]]}return arr}
export function splitTeams(items,num,next,trace=[]){let shuffled=shuffle(items,next,trace);let groups=Array.from({length:num},()=>[]);shuffled.forEach((x,i)=>groups[i%num].push(x));return groups}
export function cryptoWord(){if(!globalThis.crypto?.getRandomValues)throw Error("当前浏览器不支持 Web Crypto");return crypto.getRandomValues(new Uint32Array(1))[0]}
export function mathWord(){return Math.floor(Math.random()*UINT32_RANGE)}
