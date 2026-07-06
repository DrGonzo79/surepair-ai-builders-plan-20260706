const steps=[
  {title:'Intake mapped',body:'Riverside HVAC receives 38 web and missed-call leads per week. Owner loses nights/weekends and currently replies manually from Gmail and a phone log.'},
  {title:'Builder matched',body:'Maya R. matched at 94% fit: Twilio + HubSpot + Zapier/Make experience, 17 completed SMB jobs, reference-checked by Surepair.'},
  {title:'SMS workflow live',body:'New leads now receive a personalized SMS in under 60 seconds, with service type, ZIP code, urgency, and booking link captured.'},
  {title:'CRM write-back',body:'Qualified leads sync to HubSpot with source, SLA timer, transcript, booking outcome, and follow-up status. Acceptance due Friday.'}
];
const detail=document.getElementById('stepDetail');
function render(i){detail.innerHTML=`<h3>${steps[i].title}</h3><p>${steps[i].body}</p><p><strong>Acceptance criteria:</strong> owner can test the workflow with a fake inbound lead and see CRM + SMS logs inside the dashboard.</p>`;document.querySelectorAll('.timeline button').forEach((b,idx)=>b.classList.toggle('active',idx===i));}
document.querySelectorAll('.timeline button').forEach((b,i)=>b.addEventListener('click',()=>render(i)));render(0);
