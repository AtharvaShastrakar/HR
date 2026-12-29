// Parametric surfaces in camera space, with depth-dependent size and brightness.
function projectField(ctx,w,h,t,kind,pointer=0,scroll=0,previous=kind,mix=1){
 const {PI,sin,cos,pow}=Math,tau=PI*2
 ctx.clearRect(0,0,w,h)
 ctx.globalCompositeOperation='lighter'
 if(kind===-1){
  const narrow=w<720
  for(let j=0;j<35;j++){
   const v=j/34-.5, a=v*3+t*.38, z=sin(a)*.68, lens=4/(4-z)
   const start=narrow?.25:.29
   function point(u){
    const x=start+u*(1.08-start)
    const bend=sin(u*6.4+t*.47+v*2.3)*.045+v*.09*cos(5*u+t*.33)
    const y=(narrow?.53:.88)-.22*u+.062*sin(u*7-1.25)+bend*lens+pointer*.034*u+scroll*.09
    return [x*w,y*h]
   }
   ctx.beginPath()
   for(let i=0;i<=110;i++)ctx.lineTo(...point(i/110))
   ctx.strokeStyle='rgba(240,99,27,'+(.075+.04*cos(a))+')';ctx.lineWidth=.74;ctx.stroke()
   for(let k=0;k<39;k++){
    let u=(k*.618034+j*.236+t*(.028+.012*cos(j)))%1
    const [x,y]=point(u),q=sin(k*793+j*28),s=(.6+pow(q,16)*1.8)*lens
    ctx.fillStyle='rgba(255,145,54,'+(.18+.55*pow(q,8))+')'
    ctx.fillRect(x,y+q*q*q*11,s,s)
   }
  }
  return
 }
 function surface(kind,u,v,j){let x,y,z
   if(kind===0){
    let r=.85+.14*sin(6*u+3*v+t)
    x=r*sin(u)*cos(v);y=r*cos(u);z=r*sin(u)*sin(v)
   }else if(kind===1){
    const shape=n=>Math.sign(n)*pow(Math.abs(n),.35)
    x=.76*shape(cos(v))*shape(sin(u));y=.76*shape(cos(u));z=.76*shape(sin(v))*shape(sin(u))
   }else if(kind===2){
    let a=u*2.5+v*.28+t*.4+(j%2)*PI,r=.62+.14*sin(v*2)
    x=r*cos(a);y=(u/PI-1)*1.17;z=r*sin(a)
   }else{
    let a=v+u*3,r=.79+.27*cos(a)
    x=r*cos(u);z=r*sin(u);y=.27*sin(a)+.32*cos(u*3+t*.38)
   }
 return [x,y,z]}
 const angle=t*.23+pointer*.85, ca=cos(angle),sa=sin(angle),size=Math.min(w,h)*.315
 for(let j=0;j<64;j++){
  let v=j/64*tau
  for(let k=0;k<112;k++){
   let u=k/112*tau,x,y,z
   ;[x,y,z]=surface(kind,u,v,j)
   if(mix<1){let [ox,oy,oz]=surface(previous,u,v,j);x=ox+(x-ox)*mix;y=oy+(y-oy)*mix;z=oz+(z-oz)*mix}
   let X=x*ca-z*sa,Z=z*ca+x*sa,Y=y*.88-Z*.475
   Z=.475*y+.88*Z
   let l=3.8/(3.8-Z),px=w*.5+size*(X*.96+Y*.28)*l,py=h*.5+size*(Y*.96-X*.28)*l
   ctx.fillStyle=Z>.28?'#ffb669':Z>-.18?'#ff631f':'#8260ae'
   ctx.globalAlpha=Math.min(.92,Math.max(.14,.45+Z*.43))
   ctx.fillRect(px,py,1.55*l,1.55*l)
  }
 }
 ctx.globalAlpha=1
}
