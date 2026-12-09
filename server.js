const http=require('http'),fs=require('fs'),path=require('path'),{WebSocketServer}=require('ws');
const OK={'index.html':'text/html','game.js':'text/javascript'};
const srv=http.createServer((q,r)=>{const n=path.basename(q.url.split('?')[0])||'index.html';if(!OK[n]){r.writeHead(404);return r.end('404')}
fs.readFile(path.join(__dirname,n),(e,d)=>{if(e){r.writeHead(404);return r.end('404')}r.writeHead(200,{'Content-Type':OK[n]+'; charset=utf-8','Cache-Control':'no-cache'});r.end(d)})});
const wss=new WebSocketServer({server:srv,maxPayload:4096}),rooms=new Map(),AL='ABCDEFGHJKLMNPQRSTUVWXYZ';let nid=1;
const snd=(w,m)=>{if(w.readyState==1)w.send(JSON.stringify(m))};
const lobby=r=>r.pl.forEach(w=>snd(w,{t:'lobby',code:r.code,you:w.id,host:r.host,players:r.pl.map(x=>({id:x.id,name:x.name}))}));
function leave(w){const r=w.room;if(!r)return;w.room=null;r.pl=r.pl.filter(x=>x!==w);if(!r.pl.length){rooms.delete(r.code);return}if(r.host===w.id)r.host=r.pl[0].id;lobby(r)}
wss.on('connection',w=>{w.id=nid++;w.alive=true;w.on('pong',()=>w.alive=true);w.on('error',()=>{});
 w.on('message',d=>{let m;try{m=JSON.parse(d)}catch(x){return}if(!m||typeof m.t!='string')return;
  if(m.t=='create'||m.t=='join'){if(w.room)return;w.name=String(m.name||'Kid').slice(0,12);let r;
   if(m.t=='create'){let c;do{c=Array.from({length:4},()=>AL[Math.floor(Math.random()*AL.length)]).join('')}while(rooms.has(c));r={code:c,pl:[],host:w.id,started:false};rooms.set(c,r)}
   else{r=rooms.get(String(m.code||'').toUpperCase());if(!r)return snd(w,{t:'err',m:'No server with that code.'});if(r.started)return snd(w,{t:'err',m:'That game already started.'});if(r.pl.length>=6)return snd(w,{t:'err',m:'Server is full (6/6).'})}
   r.pl.push(w);w.room=r;return lobby(r)}
  const r=w.room;if(!r)return;
  if(m.t=='start'){if(r.host!==w.id||r.started)return;r.started=true;const seed=Math.floor(Math.random()*2147483647);r.pl.forEach(x=>snd(x,{t:'start',seed,players:r.pl.map(y=>({id:y.id,name:y.name}))}));return}
  if(!r.started)return;
  if(['s','take','gate','cb','win'].includes(m.t)||(['e','caught'].includes(m.t)&&r.host===w.id)){m.from=w.id;
   if(m.to){const x=r.pl.find(q=>q.id==m.to);if(x)snd(x,m)}else r.pl.forEach(x=>{if(x!==w)snd(x,m)})}});
 w.on('close',()=>leave(w))});
setInterval(()=>wss.clients.forEach(w=>{if(!w.alive)return w.terminate();w.alive=false;w.ping()}),25000);
srv.listen(process.env.PORT||3000,'0.0.0.0',()=>console.log('EDU is awake'));
