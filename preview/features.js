// Email enquiries use Web3Forms. Other preview actions stay local. Never put secret keys here.
// Paste your Web3Forms access key between the quotes. It is a public form ID, so it is safe in this file.
const web3formsKey='65652586-fc86-4c1f-bb84-6542446b4d10'
const settings={preview:true,whatsapp:'',bookingUrl:'',companyLinkedIn:'',endpoint:'/api/enquiry',openings:[]}
const panel=$('#panel'),bodyPanel=$('#panelbody'),more=$('#more'),extra=$('#extra')
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function showMore(flag){extra.hidden=!flag;more.setAttribute('aria-expanded',flag)}
more.onclick=()=>showMore(extra.hidden)
document.addEventListener('click',e=>{if(!e.target.closest('#more'))showMore(false);if(e.target.closest('#extra')||!e.target.closest('header'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){showMore(false);menu(false)}})
$('#menu').addEventListener('click',()=>showMore(false))
function headerScroll(){$('header').classList.toggle('glass',scrollY>62)}
window.addEventListener('scroll',headerScroll,{passive:true});headerScroll()
if(!reducedMotion&&matchMedia('(pointer:fine)').matches)all('.primary,.contact').forEach(el=>{
 el.onpointermove=e=>{const b=el.getBoundingClientRect();el.style.translate=(e.clientX-b.left-b.width/2)*.07+'px '+(e.clientY-b.top-b.height/2)*.13+'px'}
 el.onpointerleave=()=>el.style.translate=''
})
function openBox(title,markup,label='Staffix'){
 bodyPanel.innerHTML='<div class="eyebrow">'+label+'</div><h3 id="paneltitle" tabindex="-1">'+title+'</h3>'+markup
 if(!panel.open)panel.showModal()
 panel.scrollTop=0;$('#paneltitle').focus({preventScroll:true})
}
panel.onclose=()=>{if(!panel.open)bodyPanel.replaceChildren()}
function save(name,text,type='text/plain;charset=utf-8'){
 const a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(new Blob([text],{type}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6000)
}
function choices(id,options,onselect){
 let el=$(id);el.replaceChildren()
 options.forEach((item,i)=>{const b=document.createElement('button');b.textContent=item[0];el.append(b);b.onclick=()=>{for(let n of el.children)n.setAttribute('aria-pressed',n===b);onselect(item,i)}})
 el.firstChild.click()
}
choices('#sectors',[
 ['Manufacturing','A second shift needs a supervisor.','Map the handover between shifts, identify missing skills and agree which responsibilities the new supervisor will own.',0],
 ['Technology','Engineers are becoming managers.','Give first-time managers a way to practise feedback and agree how they’ll balance delivery with coaching.',2],
 ['Banking & finance','Several branches handle leave differently.','Compare the approval steps across branches and create a handbook that explains who decides at each stage.',1],
 ['Healthcare','A new clinic needs HR leadership.','A fractional HR leader can help plan headcount and set up a review rhythm for the new location.',3]
],([,title,text,i])=>$('#scenario').innerHTML='<h3>'+title+'</h3><p>'+text+'</p><a class="textlink" href="'+url(i)+'">Explore '+data[i][1].toLowerCase()+'</a>')
choices('#years',[
 ['2022–present','CEO, AdithyaPower Refractories & Insulation. Vineet leads the business across operations and strategy.'],
 ['2014–22','At Imerys he worked on acquisitions, integration, finance and product management across Asia-Pacific.'],
 ['2012–14','Investment banking and corporate finance at IDBI Capital and Edelweiss Capital.'],
 ['2010–12','MBA at IIM Lucknow, following three years as a software engineer at HP.'],
 ['2003–07','Electrical engineering at IIT (BHU). Vineet joined HP after graduation.']
],([,text])=>$('#career').textContent=text)
const modules=[
 ['Leave','Asha Rao','Two days of annual leave requested.','Approve leave','Approved · 10 days remaining'],
 ['Onboarding','Dev Shah','A new analyst starts on Monday.','Assign a mentor','Priya assigned as mentor'],
 ['Reviews','Mira Jain','The first 90-day review is due.','Schedule review','Review scheduled for Friday at 11 am'],
 ['Records','Sam Roy','New address awaiting verification.','Mark verified','Address verified'],
 ['Policies','Hybrid work','Three acknowledgements outstanding.','Simulate reminder','Reminder added to the demo queue'],
 ['Reports','Team overview','18 people · 2 on leave · 1 joining','Export report','Sample report downloaded']
]
const done=new Set()
function demo(item,index){
 const [,who,desc,action,complete]=item
 $('#workspace').innerHTML='<span class="small">Sample workspace</span><h3>'+who+'</h3><p>'+ (done.has(index)?complete:desc)+'</p><button class="primary">'+(done.has(index)?'Undo':action)+'</button>'
 $('#workspace button').onclick=()=>{
 if(index===5){save('Staffix-sample.csv','Sample team,Employees,On leave,Joining\r\nOperations,18,2,1\r\n','text/csv');$('#workspace p').textContent=complete;return}
 done.has(index)?done.delete(index):done.add(index);demo(item,index)}
}
choices('#modules',modules,demo);$('#reset').onclick=()=>{done.clear();$('#modules button').click()}
const questions=[
 ['How large is your team?',['1–20 people','21–100 people','101–500 people','Over 500 people']],
 ['What needs attention first?',['Filling a key role','Updating policies','Developing managers','Senior HR leadership']],
 ['How many hires do you expect in 90 days?',['None','1–3','4–10','More than 10']],
 ['Who handles HR today?',['The founder','An administrator','A dedicated HR team','A senior HR leader']],
 ['What keeps coming up?',['Vacancies stay open','Unclear approvals','Difficult feedback','Decisions without an HR lead']]
]
function recommend(a){
 const score=[0,0,0,0]
 score[a[1]]+=6;score[a[4]]+=3;score[0]+=[0,1,2,4][a[2]]
 score[[3,1,2,2][a[0]]]++;score[[3,1,2,1][a[3]]]+=2
 return [0,1,2,3].sort((x,y)=>score[y]-score[x]||Number(y===a[1])-Number(x===a[1])).slice(0,2)
}
function assess(a=[]){
 let n=a.length
 if(n<5){
 const [q,opts]=questions[n]
 openBox(q,'<div class="answers">'+opts.map(t=>'<button>'+t+'</button>').join('')+'</div>'+(n?'<button id="back">Back</button>':''),'HR assessment · '+(n+1)+' of 5')
 all('.answers button').forEach((b,i)=>b.onclick=()=>assess([...a,i]))
 if(n)$('#back').onclick=()=>assess(a.slice(0,-1));return
 }
 const [i,j]=recommend(a)
 openBox('Your suggested starting point','<h4>Start with '+data[i][0]+'</h4><p>'+data[i][3]+'</p><h4>Consider '+data[j][0]+' next</h4><p>'+data[j][3]+'</p><div class="flex"><button class="primary" id="transfer">Plan your first call</button><button id="again">Start over</button></div>','HR assessment')
 $('#again').onclick=()=>assess()
 $('#transfer').onclick=()=>{panel.close();need.value=i;need.onchange();$('#brief textarea').value=questions.map(([q,opts],k)=>q+' '+opts[a[k]]).join('\n');$('#brief input').value='';$('#brief [role=status]').textContent='';brief.showModal()}
}
all('[data-test]').forEach(el=>el.onclick=()=>assess())
all('[data-profile]').forEach(el=>el.onclick=()=>{
 const profile='<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Staffix | Company profile</title><style>body{margin:6% auto;max-width:850px;padding:0 5%;font:17px/1.5 Arial;color:#090d19}h1,h2{font:normal 36px Georgia;margin-bottom:6px}h1{font-size:65px;border-top:7px solid #ff802f}section{break-inside:avoid}p{margin:7px 0}img{width:104px;float:right;margin:12px;border-radius:50%}@media print{body{font-size:13px;margin:0}h2{font-size:24px}}</style><h1>Staffix</h1><p>'+$('.intro p').textContent+'</p>'+data.map(([name,title,,desc,fee])=>'<section><h2>'+name+' · '+title+'</h2><p>'+desc+'</p><p>'+fee+'</p></section>').join('')+'<section><img src="'+$('#portrait').src+'"><h2>Vineet Singh, Founder</h2><p>'+$('#about p').textContent+'</p><p><a href="'+$('#about a').href+'">Connect on LinkedIn</a></p></section>'
 save('Staffix-Profile.html',profile,'text/html')
})
const jobs=settings.preview?[['Plant Manager','Nagpur','Lead production planning, shift handovers and supervisor development.'],['Software Engineer','Pune','Build internal business tools and work with product and operations teams.'],['HR Business Partner','Bengaluru','Coach managers and lead hiring and performance reviews.']]:settings.openings
function listings(){
 const term=$('#filter').value.trim().toLowerCase(),list=$('#listings');list.replaceChildren()
 for(const [title,city,text] of jobs){
 if(!(title+' '+city).toLowerCase().includes(term))continue
 let b=document.createElement('button');b.innerHTML='<strong>'+esc(title)+'</strong><span>'+esc(city)+'</span>';list.append(b)
 b.onclick=()=>{
 openBox(esc(title),'<p>'+esc(city)+' · '+esc(text)+'</p><form><label>Name<input required name="Name"></label><label>Email<input type="email" name="Email" required></label><label>Résumé · PDF, up to 5 MB<input required type="file" accept=".pdf,application/pdf"></label><p class="small">'+(settings.preview?'Practice only. Your file stays on this device.':'Your PDF will be sent only when you confirm on the next screen.')+'</p><button class="primary">Review application</button><p role="status"></p></form>',settings.preview?'Sample application':'Application')
 $('#panel form').onsubmit=async e=>{
 e.preventDefault();const form=e.target,file=form.querySelector('[type=file]').files[0],status=form.querySelector('[role=status]')
 if(!file||file.size>5242880||!file.name.toLowerCase().endsWith('.pdf')||await file.slice(0,5).text()!=='%PDF-'){status.textContent='Choose a PDF under 5 MB.';return}
 if(!panel.open||!form.isConnected)return
 const text=[title,city,...Array.from(new FormData(form),pair=>pair.join(': ')),file.name].join('\n')
 if(!settings.preview){
 const fields=Object.fromEntries(new FormData(form))
 openBox('Review application','<p class="pre">'+esc(text)+'</p><button class="primary" id="apply">Send application with PDF</button><p role="status"></p>')
 $('#apply').onclick=async e=>{
  const button=e.currentTarget,notice=$('#panel [role=status]');button.disabled=true
  try{
   const reader=new FileReader()
   const content=await new Promise((resolve,reject)=>{reader.onload=()=>resolve(reader.result.split(',')[1]);reader.onerror=reject;reader.readAsDataURL(file)})
   const result=await fetch(settings.endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:fields.Name,email:fields.Email,message:'Application for '+title+' · '+city,content})})
   if(!result.ok||!(await result.json()).accepted)throw Error()
   notice.textContent='Application received.'
  }catch{notice.textContent='Could not confirm submission. Check before retrying.';button.disabled=false}
 };return
 }
 openBox('Application preview','<p class="pre">'+esc(text)+'</p><p>Sample role. Your résumé was not sent or saved.</p><button class="primary" id="copyApp">Save summary</button>')
 $('#copyApp').onclick=()=>save('Application-summary.txt',text)
 }
 }
 }
 if(!list.children.length)list.textContent='No matches. Try another role or city.'
}
$('#filter').oninput=listings;listings()
$('#hireNow').onclick=()=>{
 openBox('Create a hiring brief','<form>'+['Role','Location','Must-have skills','Target start date'].map(s=>'<label>'+s+'<input required name="'+s+'"></label>').join('')+'<label>Openings<input type="number" name="Openings" min="1" required value="1"></label><div class="flex"><button class="primary">Review brief</button></div></form>','Employer portal')
 $('#panel form').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);panel.close();need.value=0;need.onchange();$('#brief textarea').value=Array.from(d,p=>p.join(': ')).join('\n');$('#brief input').value=d.get('Target start date');$('#brief [role=status]').textContent='';brief.showModal()}
}
if(!settings.preview){
 $('#jobs .small').textContent=jobs.length?'Select an opening to review the role and apply.':'No vacancies currently listed.'
 $('#brief .small').textContent='Save your brief or choose a contact method below.'
 if(!settings.whatsapp){$('#wa').hidden=true;$('#whatsapp').hidden=true}
 if(!settings.bookingUrl){$('#book').hidden=true;$('#calendar').hidden=true}
 if(settings.companyLinkedIn.startsWith('https://')){const link=$('.footcols a[target]');link.href=settings.companyLinkedIn;link.textContent='Staffix on LinkedIn'}
}
function draft(){
 return ['Staffix consultation · '+data[need.value][1],$('#brief textarea').value.trim(),$('#brief input').value.trim()].filter(Boolean).join('\n')
}
// Email is live independently of the sample jobs, calendar and WhatsApp.
const enquiryInbox='aparaixrecruitment@gmail.com'
$('#brief .small').textContent='Choose Email enquiry to send your details to Staffix. Downloading a brief does not send it or book a call.'
const emailButton=$('#enquire')
emailButton.classList.add('primary')
$('#brief .flex button:first-child').classList.remove('primary')
$('#brief .flex').prepend(emailButton)
const footerEmail=$('footer [data-brief]:not(.primary)')
footerEmail.removeAttribute('data-brief')
footerEmail.onclick=()=>emailEnquiry(false)
function emailEnquiry(fromBrief=true){
 const service=fromBrief?data[need.value][1]:'General enquiry'
 const note=fromBrief?[$('#brief textarea').value.trim(),$('#brief input').value.trim()?'Target timeline: '+$('#brief input').value.trim():''].filter(Boolean).join('\n\n'):''
 openBox('Email enquiry','<form>'+
  '<input type="checkbox" name="botcheck" style="display:none" tabindex="-1" autocomplete="off" aria-hidden="true">'+
  '<p class="small">'+esc(service)+'</p>'+
  '<label>Your name<input name="name" autocomplete="name" required maxlength="90"></label>'+
  '<label>Reply email<input type="email" name="email" autocomplete="email" required maxlength="200"></label>'+
  '<label>Message<textarea name="message" required maxlength="2200">'+esc(note)+'</textarea></label>'+
  '<p class="small">Web3Forms will forward your name, email and message to Staffix.</p>'+
  '<button class="primary" type="submit">Send enquiry</button><p role="status"></p><p class="small">Alternatively, email <a class="textlink" href="mailto:'+enquiryInbox+'">'+enquiryInbox+'</a>.</p></form>','Staffix')
 const form=$('#panel form')
 for(const key of ['name','message']){
  const field=form.elements.namedItem(key)
  field.oninput=()=>field.setCustomValidity('')
 }
 form.onsubmit=async e=>{
  e.preventDefault()
  for(const key of ['name','message']){
   const field=form.elements.namedItem(key)
   if(!field.value.trim()){field.setCustomValidity('Please enter your '+key+'.');field.reportValidity();return}
  }
  const status=form.querySelector('[role=status]'),button=form.querySelector('[type=submit]')
  if(!/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(web3formsKey)){status.textContent='This form is not connected yet. Please use the email address below.';return}
  const value=key=>form.elements.namedItem(key).value.trim()
  const payload={access_key:web3formsKey,subject:'Staffix website · '+service,from_name:'Staffix website',name:value('name'),email:value('email'),service,message:value('message')}
  if(form.elements.namedItem('botcheck').checked)payload.botcheck=true
  button.disabled=true;button.textContent='Sending…';status.textContent=''
  try{
   const res=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(payload)})
   if(!res.ok||!(await res.json()).success)throw Error()
   form.reset();status.textContent='Thank you. Your enquiry has been sent.'
  }catch{status.textContent='Could not confirm your enquiry was sent. Please try again or use the email address below.'}
  button.disabled=false;button.textContent='Send enquiry'
 }
}
function contact(channel){
 if(channel==='Email'){emailEnquiry();return}
 if(channel==='WhatsApp'&&!settings.preview&&/^\d{8,15}$/.test(settings.whatsapp)){window.open('https://wa.me/'+settings.whatsapp+'?text='+encodeURIComponent(draft()),'_blank','noopener');return}
 openBox(channel+' enquiry','<form><label>Your name<input name="name" maxlength="90" required></label><label>Reply email<input type="email" name="email" required maxlength="200"></label><label>Message<textarea name="message" required maxlength="2200">'+esc(draft())+'</textarea></label><p class="small">'+(settings.preview?'Preview only. Save your draft locally. Nothing will be sent.':'Your enquiry will be sent to the Staffix team.')+'</p><button class="primary">'+(settings.preview?'Save draft':'Send enquiry')+'</button><p role="status"></p></form>',channel)
 $('#panel form').onsubmit=async e=>{
 e.preventDefault();const form=e.target,fields=Object.fromEntries(new FormData(form)),status=form.querySelector('[role=status]')
 if(settings.preview){save(channel+'-draft.txt',Object.values(fields).join('\n'));status.textContent='Draft prepared. Nothing was sent.';return}
 const submit=form.querySelector('button');submit.disabled=true
 try{let res=await fetch(settings.endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(fields)});if(!res.ok||!(await res.json()).accepted)throw Error();status.textContent='Enquiry accepted. Thank you.';form.reset()}catch{status.textContent='Could not confirm delivery. Please check before retrying.';submit.disabled=false}
 }
}
$('#enquire').onclick=()=>contact('Email');$('#wa').onclick=$('#whatsapp').onclick=()=>contact('WhatsApp')
$('#book').onclick=$('#calendar').onclick=()=>{
 if(!settings.preview&&settings.bookingUrl.startsWith('https://')){window.open(settings.bookingUrl,'_blank','noopener');return}
 openBox('Choose a preferred time','<p>Save a 30-minute reminder in your local time zone. This does not reserve a Staffix appointment or send an invitation.</p><form><label>Preferred date and time<input type="datetime-local" required></label><div class="flex"><button class="primary">Save to calendar</button></div><p role="status"></p></form>','Calendar preview')
 $('#panel form').onsubmit=e=>{
 e.preventDefault();let start=new Date($('#panel input').value),status=$('#panel [role=status]')
 if(!(start>Date.now())){status.textContent='Choose a time in the future.';return}
 const utc=d=>d.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z'
 save('Staffix-reminder.ics',['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Staffix//Preview//EN','BEGIN:VEVENT','UID:'+Date.now()+'@staffix.local','DTSTAMP:'+utc(new Date()),'DTSTART:'+utc(start),'DTEND:'+utc(new Date(+start+1800000)),'SUMMARY:Staffix consultation reminder (unconfirmed)','STATUS:TENTATIVE','END:VEVENT','END:VCALENDAR',''].join('\r\n'),'text/calendar');status.textContent='Reminder ready. No appointment was booked.'
 }
}
$('#privacy').onclick=()=>settings.preview?openBox('Privacy in this preview','<p>When you send an email enquiry, Web3Forms processes your name, reply address, service and message for delivery to Staffix. Any assessment answers included in the message are sent too. Other preview forms stay in this tab. Closing or reloading the page clears the session. Downloaded files stay on your device. The résumé check reads the file name, size and PDF header locally.</p><p>The page requests fonts from Google Fonts. Opening LinkedIn takes you to an external site. No analytics or tracking cookies have been added.</p>'):openBox('Privacy','<p>Enquiries and applications are sent to Staffix by email. Only attach a résumé if you want it shared with the hiring team. Calendar, WhatsApp and LinkedIn links open external services. This site loads Google Fonts.</p>')
