import{createClient}from'https://esm.sh/@supabase/supabase-js@2.49.4';
const c=window.PROPSATHI_CONFIG,ready=c?.key&&!c.key.includes('REPLACE_'),db=ready?createClient(c.url,c.key,{auth:{persistSession:false}}):null;
const grid=document.getElementById('psGrid'),purpose=document.getElementById('psPurpose'),dialog=document.getElementById('psDialog'),form=document.getElementById('psEnquiry');let listings=[];
function text(tag,s){const n=document.createElement(tag);n.textContent=s||'';return n}
function notice(s){grid.replaceChildren();const div=text('div',s);div.className='ps-notice';grid.append(div)}
function paint(){grid.replaceChildren();const data=listings.filter(x=>!purpose.value||x.purpose===purpose.value);if(!data.length)return notice('No currently available properties in this category.');for(const p of data){const card=document.createElement('article');card.className='ps-card';const urls=[...(p.photo_urls||[]),...((p.ps_projects?.status==='Published'?p.ps_projects.photo_urls:[])||[])];if(urls.length){const img=document.createElement('img');img.src=urls[0];img.loading='lazy';img.alt=p.title;card.append(img)}else{const blank=text('div','⌂');blank.className='ps-img';card.append(blank)}const content=document.createElement('div');content.className='ps-content';content.append(text('h3',p.title),text('p',[p.purpose,p.location,p.area].filter(Boolean).join(' · ')),text('strong',p.price||'Price on request'),text('p',p.description||''));const b=text('button','Enquire Now');b.type='button';b.onclick=()=>{dialog.dataset.property=p.id;dialog.dataset.purpose=p.purpose;dialog.dataset.location=p.location||'';document.getElementById('psEnquiryTitle').textContent=p.title;dialog.showModal()};content.append(b);card.append(content);grid.append(card)}}
async function refresh(){if(!db)return notice('Cloud setup pending: add the public Supabase key to config.js.');const{data,error}=await db.from('ps_listings').select('id,title,purpose,location,area,price,description,photo_urls,ps_projects(status,photo_urls)').eq('status','Published').order('updated_at',{ascending:false}).limit(100);if(error){console.error(error);return notice('Unable to load published properties. Check the database setup.')}listings=data||[];paint()}
form.addEventListener('submit',async e=>{e.preventDefault();if(!db)return;const f=new FormData(form),name=String(f.get('name')||'').trim(),phone=String(f.get('phone')||'').trim();if(name.length<2||phone.replace(/\D/g,'').length<8){alert('Enter a valid name and mobile number');return}const button=form.querySelector('[type=submit]');button.disabled=true;const payload={name,phone,email:String(f.get('email')||'').trim()||null,message:String(f.get('message')||'').trim(),source:'Website',status:'New',property_id:dialog.dataset.property,requirement:dialog.dataset.purpose,location:dialog.dataset.location};const{error}=await db.from('ps_enquiries').insert(payload);button.disabled=false;if(error){console.error(error);alert('Enquiry could not be submitted. Please call or WhatsApp PropSathi.');return}alert('Thank you. Your enquiry has been received.');form.reset();dialog.close()});
document.getElementById('psCancel').onclick=()=>dialog.close();purpose.addEventListener('change',paint);refresh();if(db)setInterval(refresh,60000);

// Connect the original PropSathi enquiry and callback forms to the same cloud CRM.
// Submit handling is capture-phase to stop the older browser-local demo handler.
for(const id of ['heroForm','queryForm','callbackForm','modalForm']){
 const f=document.getElementById(id);if(!f||!db)continue;
 f.addEventListener('submit',async event=>{
  event.preventDefault();event.stopImmediatePropagation();
  const data=new FormData(f);
  const name=String(data.get('name')||'').trim().slice(0,150),
        phone=String(data.get('phone')||'').trim().slice(0,20);
  if(name.length<2||phone.replace(/\D/g,'').length<8){alert('Please enter a valid name and mobile number.');return}
  const requirement=String(data.get('intent')||data.get('regarding')||'Buy').trim().slice(0,120);
  const message=String([data.get('details'),data.get('note'),data.get('listing'),data.get('budget')?'Budget: '+data.get('budget'):null,
   data.get('day')?'Preferred day: '+data.get('day'):null,data.get('time')?'Preferred time: '+data.get('time'):null].filter(Boolean).join(' | ')).slice(0,2000);
  const button=f.querySelector('[type=submit]');if(button)button.disabled=true;
  const {error}=await db.from('ps_enquiries').insert({name,phone,requirement,
    location:String(data.get('city')||data.get('location')||'').slice(0,200),
    message,source:'Website',status:'New'});
  if(button)button.disabled=false;
  if(error){console.error(error);alert('Unable to submit. Please use the Call or WhatsApp option.');return}
  f.reset();alert('Thank you. Your enquiry has been sent to the PropSathi team.');
 },true);
}
