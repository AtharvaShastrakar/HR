const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s))
const data=[
['Hire','Recruitment and executive search','Find the right person for the role.','We map the gaps in your team, find candidates and stay involved through their first 90 days.','Per successful hire, or a fixed project for team mapping.','Which skills must the person bring on day one?',[['Team mapping','Before adding headcount, we map roles, skills and reporting lines. You receive a hiring plan that shows which positions to fill first.'],['Recruitment','We source and interview candidates for individual vacancies or volume hiring. You get a shortlist with interview notes before we coordinate selection and offers.'],['Executive search','For senior or confidential roles we approach people who may not be looking. We agree a target list and make introductions directly.']]],
['Build','Policies and HR operations','Make the rules easy to follow.','We turn everyday questions about leave, benefits and conduct into clear policies for your team.','Fixed project with agreed deliverables and timing.','Which policy generates the most questions from employees?',[['HR audit','We check employee files, contracts and approval processes. A ranked list of findings gives your team a practical order for addressing gaps.'],['Employee handbook','We bring policies on leave, hybrid work, expenses, performance and grievances into one plain-language guide for employees and managers.'],['Benefits','We compare your benefits with similar employers and explain eligibility, enrolment and claims in language your employees can use.']]],
['Grow','Coaching and benchmarking','Help new managers lead.','We give managers space to practise difficult conversations and support newly promoted leaders one to one.','A project for a workshop or market review, or a retainer for ongoing coaching.','Which decision or conversation should feel easier after coaching?',[['Manager workshops','Managers practise giving feedback, discussing performance and responding to conduct concerns. We start with a skills baseline and review progress after training.'],['Leadership coaching','We use 360-degree feedback to agree on a few behaviours to practise. Individual sessions and sponsor reviews track progress against a development plan.'],['Market benchmarking','Compare pay by role, level and location. We also review benefits, team size and reporting lines so you can decide where to make changes.']]],
['Lead','Fractional HR and advisory','Bring HR into the boardroom.','A part-time HR leader can work alongside your team, or an adviser can help with a particular decision.','Monthly retainer for leadership and advice. HR software is priced per employee per month.','Do you need someone to own decisions or advise your existing team?',[['Fractional HR','A senior HR leader joins the business for agreed days each month, leads the HR team and represents people priorities in leadership meetings.'],['HR advisory','Get a second opinion on a sensitive case, a proposed restructure or a question about how your organisation should work.'],['HR management software','We configure employee records, leave approvals, hiring, reviews, policies and reports. We transfer existing data and train the people who will run the system.']]]
]
for(let i=0;i<17;i++)$('#mark').innerHTML+='<path d="M-1.65 -24H1.65L.8 -6H-.8Z" transform="rotate('+(i-8)*10.7+')"/>'
let selected=0,active=-1,reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches
const url=i=>'#'+data[i][0].toLowerCase()
data.forEach(([name,title],i)=>{
 $('#quick').insertAdjacentHTML('beforeend','<a href="'+url(i)+'">'+name+'</a>')
 $('#need').add(new Option(name+' · '+title,i))
 let a=document.createElement('a');a.href=url(i);a.className='service';a.innerHTML='<span>'+name+'</span><small>'+title+'</small>'
 a.onmouseenter=a.onfocus=()=>select(i);$('#rows').append(a)
})
let prior=0,changeTime=-2;function select(i){if(i!==selected){prior=selected;changeTime=t}selected=i;all('.service').forEach((el,j)=>el.classList.toggle('active',i===j));dirty=true}
function menu(show){$('#nav').classList.toggle('open',show);$('#menu').setAttribute('aria-expanded',show)}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'))
function route(){
 menu(false)
 const hash=location.hash||'#home',i=data.findIndex((d,j)=>url(j)===hash)
 const changedPage=active!==i
 if(changedPage&&!reducedMotion)(i<0?$('#home'):$('#detail')).animate?.([{opacity:.17,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:520,easing:'ease-out'})
 active=i;$('#home').hidden=i>=0;$('#detail').hidden=i<0
 if(i>=0){
 const [name,title,line,story,fee,q,items]=data[i],next=(i+1)%4
 document.title=name+' | Staffix'
 $('#detail').innerHTML='<section class="pad layout top"><div><div class="eyebrow">'+name+' / '+title+'</div><h1>'+line+'</h1><p>'+story+'</p><button class="primary" data-brief>Plan your first call</button></div><div class="stage"><canvas id="model" aria-hidden="true"></canvas></div></section><section class="pad layout light"><div><div class="eyebrow">Working together</div><h2>What you get.</h2><p>'+fee+'</p></div><div>'+items.map(([head,text])=>'<h3>'+head+'</h3><p>'+text+'</p>').join('')+'</div></section><a class="next" href="'+url(next)+'">Explore '+data[next][1].toLowerCase()+'</a>'
 window.scrollTo({top:0,behavior:'instant'})
 }else{
 document.title='Staffix | HR consulting for growing businesses'
 const target=document.getElementById(hash.slice(1))||$('#home')
 target.scrollIntoView({behavior:reducedMotion||!location.hash?'instant':'smooth'})
 }
 dirty=true
}
window.onhashchange=route
const steps={Brief:'Agree on the role, salary range, timeline and the skills you need from day one.',Source:'Search job boards and networks, then approach people who aren’t actively looking.',Screen:'Interview candidates and share a shortlist with notes on skills, motivation and team fit.',Select:'Coordinate interviews and assessments so hiring managers can compare feedback.',Offer:'Agree on terms, check references and prepare the paperwork for joining.',Join:'Plan onboarding and check in through day 90 to catch problems while there’s time to help.'}
Object.entries(steps).forEach(([name,desc],i)=>{
 const b=document.createElement('button');b.textContent=name;$('#timeline').append(b)
 b.onclick=()=>{all('#timeline button').forEach(el=>el.setAttribute('aria-pressed',el===b));$('#step').innerHTML='<p>'+desc+'</p>'};if(!i)b.click()
})
const brief=$('#brief'),need=$('#need'),film=$('#overview'),range=$('.transport input')
need.onchange=()=>$('#suggest').textContent='To discuss: '+data[need.value][5]
document.addEventListener('click',e=>{
 if(e.target.closest('[data-brief]')){need.value=e.target.closest("[data-brief]").dataset.service??(active<0?selected:active);need.onchange();$('#brief [role=status]').textContent='';menu(false);brief.showModal()}
 if(e.target.closest('.close'))e.target.closest('dialog').close()
})
$('#brief form').onsubmit=e=>{
 e.preventDefault()
 const d=data[need.value],text=['Staffix | '+d[1],'','Goal: '+$('#brief textarea').value,'Timing: '+($('#brief input').value||'To agree'),'','First meeting (30 minutes)',d[5],...d[6].map(x=>x[0]+' — '+x[1]),'','Engagement: '+d[4],'Next step: agree on scope, timing and price.'].join('\n')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));a.download='Staffix-'+d[0]+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);$('#brief [role=status]').textContent='Your brief is ready. No information was sent.'
}
let pointer=0,px=0,t=0,last=0,dirty=true,playing=false,position=0,chapter=-1
function draw(canvas,kind,time){
 if(!canvas)return
 const b=canvas.getBoundingClientRect(),w=b.width,h=b.height
 if(!w||!h||b.bottom<0||b.top>innerHeight)return
 const ratio=Math.min(2,devicePixelRatio),ctx=canvas.getContext('2d')
 if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)}
 ctx.setTransform(ratio,0,0,ratio,0,0);const m=canvas.id==="art"&&!reducedMotion?Math.min(1,(t-changeTime)/.8):1;projectField(ctx,w,h,time,kind,px,scrollY/innerHeight,prior,m*m*(3-2*m))
}
function overview(){
 const i=Math.min(3,Math.floor(position/6))
 if(chapter!==i){chapter=i;$('#caption').innerHTML='<div><h3>'+data[i][0]+'</h3><p>'+data[i][3]+'</p></div>'}
 range.value=position;$('#pause').textContent=playing?'Pause':position===24?'Replay':'Play'
 draw($('#film'),i,position)
}
$('#watch').onclick=()=>{position=0;playing=true;film.showModal();overview()}
$('#pause').onclick=()=>{if(position===24)position=0;playing=!playing;overview()}
range.oninput=()=>{position=+range.value;overview()}
window.onpointermove=e=>pointer=e.clientX/innerWidth-.5
window.onresize=window.onscroll=()=>dirty=true
function frame(now){
 requestAnimationFrame(frame)
 if(now-last<32&&!dirty)return
 const dt=Math.min(.08,(now-last)/1000);last=now
 if(film.open){if(playing){position=Math.min(24,position+dt);if(position===24)playing=false}if(playing||dirty||position===24)overview();dirty=false;return}
 if(reducedMotion&&!dirty)return
 if(!reducedMotion){t+=dt;px+=(pointer-px)*.09}
 if(active<0){draw($('#threads'),-1,t);draw($('#art'),selected,t)}else draw($('#model'),active,t)
 dirty=false
}
select(0);route();requestAnimationFrame(frame)
if(!reducedMotion&&'IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('wait');observer.unobserve(e.target)}}))
 all('#home .pad h2,#home .pad img').forEach(el=>{el.classList.add('reveal','wait');observer.observe(el)})
}
