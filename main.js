const program=[
['§','Të drejtat studentore','Përfaqësim institucional dhe trajtim i barabartë për çdo student.',['Konsultime me përfaqësuesit e të gjitha drejtimeve.','Dokumentim dhe adresim i kërkesave te organet kompetente.','Informim mbi të drejtat, obligimet dhe procedurat studentore.','Respektim i privatësisë dhe konfidencialitetit.']],
['◫','Cilësia akademike','Kushte më të mira për studim dhe komunikim më i qartë akademik.',['Konsultime për oraret e ligjëratave dhe provimeve.','Adresim i mbivendosjeve dhe paqartësive mbi kriteret e vlerësimit.','Evidentim i nevojave për laboratorë, pajisje, softuer dhe hapësira studimi.','Qasje në materialet mësimore të autorizuara.']],
['↗','Karrierë dhe praktikë','Lidhje me industrinë e IT-së, institucionet publike dhe arsimin.',['Informim për praktika profesionale dhe vende pune.','Takime me kompani, ish-studentë dhe profesionistë.','Punëtori për CV, portofol dhe intervista teknike.','Bashkëpunim me shkolla për studentët e orientuar drejt mësimdhënies.']],
['⌘','Shkencë dhe inovacion','Më shumë hapësirë për ide, projekte dhe kërkim shkencor.',['Punëtori në inteligjencë artificiale, programim, siguri kibernetike dhe analiza të të dhënave.','Prezantime të projekteve studentore dhe gara teknologjike.','Bashkëpunim mes ciklit të parë dhe të dytë.','Mbështetje informative për konferenca dhe publikime.']],
['▤','Komunikim digjital','Informacion i organizuar dhe i qasshëm, pa zëvendësuar sistemet zyrtare.',['Kanal plotësues për njoftime, aktivitete dhe bursa.','Publikim i raporteve dhe dokumenteve të përshtatshme për publikun.','Mekanizëm i propozuar për kërkesa dhe sugjerime.']],
['◎','Bashkëpunim ndëruniversitar','Mundësi për shkëmbim përvojash edhe jashtë fakultetit.',['Bashkëpunim me kuvendet dhe klubet studentore ekzistuese.','Informim për Erasmus+, konferenca dhe shkolla verore.','Aktivitete të përbashkëta me fakultete të tjera.']],
['♡','Mirëqenie dhe gjithëpërfshirje','Një mjedis akademik ku respektohen nevojat e çdo studenti.',['Aktivitete sportive, kulturore dhe vullnetare.','Adresim i nevojave të studentëve me aftësi të kufizuara.','Konsultime për studentët që punojnë ose udhëtojnë nga qytete të tjera.','Informim për bursa dhe mundësi mbështetëse.']]
];
const projects=[
['◉','FSHI Tech & Career Forum','Takime me profesionistë, kompani dhe ish-studentë.','Pavarësisht drejtimit, studentët mund të njihen me përvojat e punës, praktikat, kërkesat e industrisë dhe perspektivat në arsim e institucione publike.'],
['⌘','FSHI Innovation Challenge','Prezantime të ideve dhe projekteve teknologjike.','Studentët mund të zhvillojnë zgjidhje në ekipe, të prezantojnë aplikacione dhe të shkëmbejnë njohuri me mentorë, sipas mundësive.'],
['▤','FSHI Academic Support','Mentorim dhe grupe studimore.','Studentët e viteve më të larta mund të ndihmojnë vullnetarisht në orientim dhe në lëndët bazë, në bashkëpunim me stafin akademik.'],
['◎','FSHI Research Forum','Hulumtime, prezantime dhe bashkëpunim akademik.','Hapësirë për prezantimin e punimeve, ideve kërkimore dhe shkëmbimin e përvojave të studentëve nga të dy ciklet.'],
['◫','FSHI Digital Connect','Komunikim studentor i strukturuar.','Kanal plotësues për njoftime, mundësi akademike, propozime dhe informim mbi veprimtarinë e Kuvendit.'],
['♡','FSHI Tech for Society','Teknologji në shërbim të komunitetit.','Iniciativa edukative, vullnetare dhe shoqërore që përdorin aftësitë teknologjike për të ndihmuar komunitetin.']
];
const years=[['Viti I','Orientim, mentorim, informim mbi procedurat dhe mbështetje në bazat e programimit.'],['Viti II','Grupe studimore, projekte praktike dhe shkëmbim njohurish.'],['Viti III','Portofol profesional, praktika dhe informim për diplomim në programet trevjeçare.'],['Viti IV','Informim për diplomimin, karrierën dhe mundësitë e vazhdimit të studimeve.'],['Magjistratura','Hulumtim, konferenca, mentorim akademik dhe zhvillim i avancuar profesional.']];
const iconPaths={
 rights:'<path d="M12 3v18M5 21h14M3 7h18M6 7l-4 7h8L6 7ZM18 7l-4 7h8l-4-7Z"/>',
 academic:'<path d="m2 9 10-5 10 5-10 5L2 9Zm4 2v6c4 3 8 3 12 0v-6M22 9v7"/>',
 career:'<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 13h18M10 13v2h4v-2"/>',
 tech:'<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/>',
 digital:'<rect x="3" y="3" width="18" height="14" rx="2"/><path d="M8 21h8m-4-4v4M7 8h10M7 12h7"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"/>',
 heart:'<path d="M20.8 8.6c0-5.1-6-6-8.8-2.2C9.2 2.6 3.2 3.5 3.2 8.6c0 3.8 4 6.9 8.8 10.9 4.8-4 8.8-7.1 8.8-10.9Z"/>',
 people:'<circle cx="9" cy="7" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 4a3 3 0 0 1 0 6m2 4a5 5 0 0 1 3 4v2"/>',
 light:'<path d="M9 18h6m-5 3h4M8 15c0-3-3-3-3-7a7 7 0 0 1 14 0c0 4-3 4-3 7l-1 3H9l-1-3Z"/>',
 book:'<path d="M12 5v16M12 5C9 3 5 3 2 4v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-3-1-7-1-10 1Z"/>',
 flask:'<path d="M9 3h6m-5 0v7l-6 9a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2l-6-9V3M7 15h10"/>',
 chat:'<path d="M21 12a8 8 0 0 1-8 8H3l2.5-4A8 8 0 1 1 21 12Z M8 12h8"/>',
 community:'<path d="M3 10l9-7 9 7v10H3V10Z"/><path d="M12 17c-7-4-3-8 0-5 3-3 7 1 0 5Z"/>'
};
const icon=(name)=>'<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+iconPaths[name]+'</svg>';
const programIcons=['rights','academic','career','tech','digital','globe','heart'];
const projectIcons=['people','light','book','flask','chat','community'];
document.querySelector('#program-grid').innerHTML=program.map(([i,t,d,l],n)=>'<article class="program-card"><div class="icon" aria-hidden="true">'+icon(programIcons[n])+'</div><div class="card-content"><h3>'+t+'</h3><p>'+d+'</p><details><summary>Lexo më shumë</summary><ul>'+l.map(x=>'<li>'+x+'</li>').join('')+'</ul></details></div></article>').join('');
document.querySelector('#projects').innerHTML=projects.map(([i,t,d,l],n)=>'<article class="project"><div class="project-icon" aria-hidden="true">'+icon(projectIcons[n])+'</div><div class="card-content"><h3>'+t+'</h3><p>'+d+'</p><details><summary>Lexo më shumë</summary><p>'+l+'</p></details></div></article>').join('');
document.querySelector('#years').innerHTML=years.map(([t,d],n)=>'<article class="year"><div class="year-icon">'+icon(['book','tech','career','academic','flask'][n])+'</div><b>'+t+'</b><p>'+d+'</p></article>').join('');
const menu=document.querySelector('.menu'), nav=document.querySelector('#navlinks');function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
