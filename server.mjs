// Optional same-origin server. Disabled by default. No credentials go into the browser.
import http from 'node:http'
import {readFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {extname} from 'node:path'
const env=process.env
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css','.jpg':'image/jpeg'}
const counts=new Map()
export async function deliver(payload,config=env,send){
 const {name,email,message,content}=payload
 if(![name,email,message].every(x=>typeof x==='string'&&x.trim().length>0)||name.length>90||email.length>200||message.length>2200||!/^\S+@\S+\.\S+$/.test(email)||/[\r\n]/.test(email+name))return 400
 let attachments=[]
 if(content!==undefined){
  if(typeof content!=='string'||content.length>6990508)return 400
  const file=Buffer.from(content,'base64')
  if(file.length>5242880||file.subarray(0,5).toString()!=='%PDF-'||file.toString('base64')!==content)return 400
  attachments=[{filename:'resume.pdf',content:file,contentType:'application/pdf'}]
 }
 if(!config.STAFFIX_TO||!config.STAFFIX_FROM||!config.SMTP_URL||config.ENABLE_DELIVERY!=='yes')return 503
 const sender=send??(await import('nodemailer')).default.createTransport(config.SMTP_URL)
 const result=await sender.sendMail({from:config.STAFFIX_FROM,to:config.STAFFIX_TO,replyTo:email,subject:attachments.length?'Staffix application':'Staffix enquiry',text:[name,email,message].join('\n'),attachments,disableFileAccess:true,disableUrlAccess:true})
 return result.accepted?.length?200:502
}
if(process.argv[1]===fileURLToPath(import.meta.url))http.createServer(async(req,res)=>{
 const finish=status=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify({accepted:status===200}))}
 try{
  if(req.method==='GET'){
   const path=req.url==='/'?'/index.html':req.url
   if(!/^\/[a-zA-Z0-9_-]+\.(html|css|js|jpg)$/.test(path))return finish(404)
   const file=await readFile(new URL('./preview'+path,import.meta.url))
   res.writeHead(200,{'Content-Type':types[extname(path)]});return res.end(file)
  }
  if(req.method!=='POST'||req.url!=='/api/enquiry')return finish(404)
  if(!env.SITE_ORIGIN||req.headers.origin!==env.SITE_ORIGIN||req.headers['content-type']!=='application/json')return finish(403)
  const ip=req.socket.remoteAddress,now=Date.now()
  for(const [key,val] of counts)if(val.until<now)counts.delete(key)
  const bucket=counts.get(ip)||{until:now+60000,n:0};counts.set(ip,bucket)
  if(++bucket.n>8)return finish(429)
  let total=0,parts=[]
  for await(const chunk of req){total+=chunk.length;if(total>7100000)return finish(413);parts.push(chunk)}
  let payload
  try{payload=JSON.parse(Buffer.concat(parts).toString())}catch{return finish(400)}
  finish(await deliver(payload))
 }catch{finish(500)}
}).listen(Number(env.PORT||8080),'127.0.0.1')
