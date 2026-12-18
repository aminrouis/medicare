
(function(){
  var $=function(id){return document.getElementById(id)};

  /* ---------------- translations ---------------- */
  var T={
  en:{
    hero_h1:"Never miss a pill again.",hero_lead:"MediCare calls you when it is time, and shows the photo of your medicine.",
    login:"Log in",logout:"Log out",how_link:"How it works",calling:"MediCare is calling",ex_time:"08:00 · Morning",
    how_h2:"How it works",step:"Step ",
    s1_h:"Your doctor creates your account",s1_p:"You receive an email and a password.",s2_h:"Your doctor adds your medicines",s2_p:"Name, photo and time of day.",
    s3_h:"Get the call",s3_p:"At the right time, a full screen shows the photo and name.",s4_h:"Tap \"Taken\"",s4_p:"Your doctor can see your history.",
    ready_h2:"Ready to start?",email:"Email",password:"Password",no_acc:"No account?",create_one:"Create one",
    demo_admin:"Demo admin:",create_h2:"Create an account",fullname:"Full name",role_patient:"Patient",role_doctor:"Doctor",role_admin:"Admin",
    reg_note:"For doctors. Your doctor creates your patient account.",add_pat:"Add a patient",pat_hint:"Give the patient this email and password so they can log in.",create_pat_btn:"Create patient",no_meds_doc:"No medicine yet for this patient.",create_btn:"Create account",have_acc:"Already have an account?",
    my_meds:"My medicines",add_med:"Add a medicine",name:"Name",time:"Time",photo:"Photo",ph_name:"e.g. Aspirin 100 mg",save_med:"Save medicine",
    no_meds:"No medicine yet. Your doctor will add your medicines.",test_call:"Test call",del:"Delete",
    taken_today:"Taken today",not_taken:"Not taken yet",coming_up:"Coming up",photo_of:"Photo of ",
    my_patients:"My patients",no_pat:"No patient yet. Add your first patient above.",
    th_patient:"Patient",th_treatment:"Treatment",th_7days:"Last 7 days",th_status:"Status",
    on_track:"On track",check_in:"Check in",missed:"Missed doses",none_yet:"None yet",n_of_m:"{a} of {b} taken",
    accounts:"Accounts",export_csv:"Export CSV",th_name:"Name",th_role:"Role",active:"Active",disabled:"Disabled",disable:"Disable",enable:"Enable",
    footer:"© 2026 MediCare · University project",call_time:"Time to take your medicine · ",in5:"In 5 min",taken:"Taken",
    aria_later:"Remind me in 5 minutes",aria_taken:"I took it",
    e_generic:"Something went wrong.",
    "Wrong email or password.":"Wrong email or password.","This email is already used.":"This email is already used.",
    "This account is disabled.":"This account is disabled.","Time must look like 08:30.":"Time must look like 08:30.",
    "Enter a name, a valid email and a password (4+ characters).":"Enter a name, a valid email and a password (4+ characters).",
    "Enter a medicine name (60 characters max).":"Enter a medicine name (60 characters max).","The photo must be an image.":"The photo must be an image.","The photo is too large (3 MB maximum).":"The photo is too large (3 MB maximum).",
    reset_pw:"Reset password",new_pw:"New password",change_pw_btn:"Change password",edit:"Edit",save_changes:"Save changes",cancel:"Cancel",keep_photo:"Leave empty to keep the current photo.",del_pat:"Delete patient",confirm_del_pat:"Delete this patient and all their medicines?",no_doses:"No doses due yet",
    "Too many failed attempts. Try again in 5 minutes.":"Too many failed attempts. Try again in 5 minutes.","Password changed.":"Password changed.","The password must have at least 4 characters.":"The password must have at least 4 characters."
  },
  fr:{
    hero_h1:"N'oubliez plus jamais un médicament.",hero_lead:"MediCare vous appelle à l'heure et affiche la photo de votre médicament.",
    login:"Se connecter",logout:"Se déconnecter",how_link:"Comment ça marche",calling:"MediCare vous appelle",ex_time:"08:00 · Matin",
    how_h2:"Comment ça marche",step:"Étape ",
    s1_h:"Votre médecin crée votre compte",s1_p:"Vous recevez un e-mail et un mot de passe.",s2_h:"Votre médecin ajoute vos médicaments",s2_p:"Nom, photo et heure de prise.",
    s3_h:"Recevez l'appel",s3_p:"À l'heure prévue, un écran plein affiche la photo et le nom.",s4_h:"Appuyez sur « Pris »",s4_p:"Votre médecin voit votre historique.",
    ready_h2:"Prêt à commencer ?",email:"E-mail",password:"Mot de passe",no_acc:"Pas de compte ?",create_one:"Créer un compte",
    demo_admin:"Admin de démonstration :",create_h2:"Créer un compte",fullname:"Nom complet",role_patient:"Patient",role_doctor:"Médecin",role_admin:"Admin",
    reg_note:"Réservé aux médecins. Votre médecin crée votre compte patient.",add_pat:"Ajouter un patient",pat_hint:"Donnez cet e-mail et ce mot de passe au patient pour qu'il puisse se connecter.",create_pat_btn:"Créer le patient",no_meds_doc:"Aucun médicament pour ce patient.",create_btn:"Créer le compte",have_acc:"Vous avez déjà un compte ?",
    my_meds:"Mes médicaments",add_med:"Ajouter un médicament",name:"Nom",time:"Heure",photo:"Photo",ph_name:"ex. Aspirine 100 mg",save_med:"Enregistrer",
    no_meds:"Aucun médicament pour le moment. Votre médecin les ajoutera.",test_call:"Tester l'appel",del:"Supprimer",
    taken_today:"Pris aujourd'hui",not_taken:"Pas encore pris",coming_up:"À venir",photo_of:"Photo de ",
    my_patients:"Mes patients",no_pat:"Aucun patient. Ajoutez votre premier patient ci-dessus.",
    th_patient:"Patient",th_treatment:"Traitement",th_7days:"7 derniers jours",th_status:"Statut",
    on_track:"Régulier",check_in:"À surveiller",missed:"Prises manquées",none_yet:"Aucun",n_of_m:"{a} sur {b} prises",
    accounts:"Comptes",export_csv:"Exporter en CSV",th_name:"Nom",th_role:"Rôle",active:"Actif",disabled:"Désactivé",disable:"Désactiver",enable:"Activer",
    footer:"© 2026 MediCare · Projet universitaire",call_time:"C'est l'heure de votre médicament · ",in5:"Dans 5 min",taken:"Pris",
    aria_later:"Me rappeler dans 5 minutes",aria_taken:"Je l'ai pris",
    e_generic:"Une erreur est survenue.",
    "Wrong email or password.":"E-mail ou mot de passe incorrect.","This email is already used.":"Cet e-mail est déjà utilisé.",
    "This account is disabled.":"Ce compte est désactivé.","Time must look like 08:30.":"L'heure doit ressembler à 08:30.",
    "Enter a name, a valid email and a password (4+ characters).":"Saisissez un nom, un e-mail valide et un mot de passe (4 caractères minimum).",
    "Enter a medicine name (60 characters max).":"Saisissez un nom de médicament (60 caractères maximum).","The photo must be an image.":"La photo doit être une image.","The photo is too large (3 MB maximum).":"La photo est trop grande (3 Mo maximum).",
    reset_pw:"Réinitialiser le mot de passe",new_pw:"Nouveau mot de passe",change_pw_btn:"Changer le mot de passe",edit:"Modifier",save_changes:"Enregistrer les modifications",cancel:"Annuler",keep_photo:"Laissez vide pour garder la photo actuelle.",del_pat:"Supprimer le patient",confirm_del_pat:"Supprimer ce patient et tous ses médicaments ?",no_doses:"Aucune prise prévue pour l'instant",
    "Too many failed attempts. Try again in 5 minutes.":"Trop de tentatives échouées. Réessayez dans 5 minutes.","Password changed.":"Mot de passe modifié.","The password must have at least 4 characters.":"Le mot de passe doit contenir au moins 4 caractères."
  },
  ar:{
    hero_h1:"لا تنسَ دواءك بعد اليوم.",hero_lead:"يتصل بك MediCare في الوقت المناسب ويعرض صورة دوائك.",
    login:"تسجيل الدخول",logout:"تسجيل الخروج",how_link:"كيف يعمل",calling:"MediCare يتصل بك",ex_time:"08:00 · الصباح",
    how_h2:"كيف يعمل",step:"الخطوة ",
    s1_h:"ينشئ طبيبك حسابك",s1_p:"تحصل على بريد إلكتروني وكلمة مرور.",s2_h:"يضيف طبيبك أدويتك",s2_p:"الاسم والصورة ووقت الجرعة.",
    s3_h:"استقبل المكالمة",s3_p:"في الوقت المحدد تظهر شاشة كاملة بصورة الدواء واسمه.",s4_h:"اضغط «تم»",s4_p:"يرى طبيبك سجل جرعاتك.",
    ready_h2:"هل أنت مستعد للبدء؟",email:"البريد الإلكتروني",password:"كلمة المرور",no_acc:"ليس لديك حساب؟",create_one:"أنشئ حساباً",
    demo_admin:"مشرف تجريبي:",create_h2:"إنشاء حساب",fullname:"الاسم الكامل",role_patient:"مريض",role_doctor:"طبيب",role_admin:"مشرف",
    reg_note:"للأطباء فقط. طبيبك ينشئ حساب المريض الخاص بك.",add_pat:"إضافة مريض",pat_hint:"أعطِ المريض هذا البريد الإلكتروني وكلمة المرور ليتمكن من تسجيل الدخول.",create_pat_btn:"إنشاء المريض",no_meds_doc:"لا توجد أدوية لهذا المريض بعد.",create_btn:"إنشاء الحساب",have_acc:"لديك حساب بالفعل؟",
    my_meds:"أدويتي",add_med:"إضافة دواء",name:"الاسم",time:"الوقت",photo:"الصورة",ph_name:"مثال: أسبرين 100 ملغ",save_med:"حفظ الدواء",
    no_meds:"لا توجد أدوية بعد. سيضيفها طبيبك.",test_call:"تجربة المكالمة",del:"حذف",
    taken_today:"أُخذ اليوم",not_taken:"لم يُؤخذ بعد",coming_up:"قادم",photo_of:"صورة ",
    my_patients:"مرضاي",no_pat:"لا يوجد مرضى بعد. أضف أول مريض أعلاه.",
    th_patient:"المريض",th_treatment:"العلاج",th_7days:"آخر 7 أيام",th_status:"الحالة",
    on_track:"منتظم",check_in:"يحتاج متابعة",missed:"جرعات فائتة",none_yet:"لا شيء بعد",n_of_m:"{a} من {b} جرعات",
    accounts:"الحسابات",export_csv:"تصدير CSV",th_name:"الاسم",th_role:"الدور",active:"مفعّل",disabled:"معطّل",disable:"تعطيل",enable:"تفعيل",
    footer:"© 2026 MediCare · مشروع جامعي",call_time:"حان وقت دوائك · ",in5:"بعد 5 دقائق",taken:"تم",
    aria_later:"ذكّرني بعد 5 دقائق",aria_taken:"أخذته",
    e_generic:"حدث خطأ ما.",
    "Wrong email or password.":"البريد الإلكتروني أو كلمة المرور غير صحيحة.","This email is already used.":"هذا البريد الإلكتروني مستخدم بالفعل.",
    "This account is disabled.":"هذا الحساب معطّل.","Time must look like 08:30.":"يجب أن يكون الوقت بصيغة 08:30.",
    "Enter a name, a valid email and a password (4+ characters).":"أدخل الاسم وبريداً إلكترونياً صحيحاً وكلمة مرور (4 أحرف على الأقل).",
    "Enter a medicine name (60 characters max).":"أدخل اسم الدواء (60 حرفاً كحد أقصى).","The photo must be an image.":"يجب أن تكون الصورة ملف صورة.","The photo is too large (3 MB maximum).":"الصورة كبيرة جداً (الحد الأقصى 3 ميغابايت).",
    reset_pw:"إعادة تعيين كلمة المرور",new_pw:"كلمة مرور جديدة",change_pw_btn:"تغيير كلمة المرور",edit:"تعديل",save_changes:"حفظ التعديلات",cancel:"إلغاء",keep_photo:"اتركه فارغاً للإبقاء على الصورة الحالية.",del_pat:"حذف المريض",confirm_del_pat:"هل تريد حذف هذا المريض وجميع أدويته؟",no_doses:"لا جرعات مستحقة بعد",
    "Too many failed attempts. Try again in 5 minutes.":"محاولات فاشلة كثيرة. حاول مرة أخرى بعد 5 دقائق.","Password changed.":"تم تغيير كلمة المرور.","The password must have at least 4 characters.":"يجب أن تحتوي كلمة المرور على 4 أحرف على الأقل."
  }};
  var LOCALE={en:'en-GB',fr:'fr-FR',ar:'ar-u-nu-latn'};
  var lang='en';
  try{var sv=localStorage.getItem('medicare-lang'); if(sv&&T[sv]) lang=sv}catch(e){}
  function t(k,v){var s=(T[lang][k]!==undefined?T[lang][k]:(T.en[k]!==undefined?T.en[k]:k)); if(v) for(var x in v) s=s.replace('{'+x+'}',v[x]); return s}

  function applyLang(){
    document.documentElement.lang=lang; document.documentElement.dir=(lang==='ar'?'rtl':'ltr');
    document.documentElement.style.setProperty('--step','"'+t('step')+'"');
    $('lang').value=lang;
    [].forEach.call(document.querySelectorAll('[data-i18n]'),function(el){el.textContent=t(el.getAttribute('data-i18n'))});
    [].forEach.call(document.querySelectorAll('[data-i18n-ph]'),function(el){el.placeholder=t(el.getAttribute('data-i18n-ph'))});
    [].forEach.call(document.querySelectorAll('[data-i18n-aria]'),function(el){el.setAttribute('aria-label',t(el.getAttribute('data-i18n-aria')))});
    $('lang').setAttribute('aria-label',lang==='fr'?'Langue':(lang==='ar'?'اللغة':'Language'));
  }

  /* ---------------- app: normal PHP form submissions (no API) ---------------- */
  var initial=window.MEDICARE_DATA||{};
  var user=initial.user||null, meds=initial.medicines||[], cur='home';
  var patients=initial.patients||[], accounts=initial.accounts||[];
  var PILL='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#dff1ef"/><g transform="rotate(-35 50 50)"><rect x="22" y="38" width="56" height="24" rx="12" fill="#fff" stroke="#0b7a75" stroke-width="3"/><path d="M50 38h16a12 12 0 0 1 0 24H50z" fill="#0b7a75"/></g></svg>');
  function esc(s){var d=document.createElement('div');d.textContent=s==null?'':String(s);return d.innerHTML}
  function hhmm(d){return ('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2)}
  function postAction(action, values){var f=document.createElement('form');f.method='post';f.action='index.php';var a=document.createElement('input');a.type='hidden';a.name='action';a.value=action;f.appendChild(a);var cs=document.createElement('input');cs.type='hidden';cs.name='csrf';cs.value=initial.csrf||'';f.appendChild(cs);Object.keys(values||{}).forEach(function(k){var x=document.createElement('input');x.type='hidden';x.name=k;x.value=values[k];f.appendChild(x)});document.body.appendChild(f);f.submit()}
  document.addEventListener('submit',function(e){var f=e.target;if(f.method&&f.method.toLowerCase()==='post'&&!f.querySelector('[name=csrf]')){var cs=document.createElement('input');cs.type='hidden';cs.name='csrf';cs.value=initial.csrf||'';f.appendChild(cs)}},true);
  var views=['home','login','register','patient','doctor','admin'];
  function show(v){cur=v;views.forEach(function(x){$('v-'+x).hidden=(x!==v)});$('navbtns').innerHTML=user?'<span class="muted">'+esc(user.name)+' · '+t('role_'+user.role)+'</span><button class="btn alt sm" id="logout" type="button">'+t('logout')+'</button>':'<button class="btn alt sm" data-go="login" type="button">'+t('login')+'</button>';if(v==='patient')renderMeds();if(v==='doctor')renderPatients();if(v==='admin')renderAccounts()}
  function go(v){show(v);window.scrollTo(0,0)}
  document.addEventListener('click',function(e){var g=e.target.closest('[data-go]');if(g){go(user?user.role:g.getAttribute('data-go'));return}if(e.target.id==='logout')postAction('logout',{});});
  $('home').addEventListener('click',function(){go(user?user.role:'home')});
  $('howlink').addEventListener('click',function(e){e.preventDefault();$('how').scrollIntoView({behavior:'smooth'})});
  $('lang').addEventListener('change',function(){lang=this.value;try{localStorage.setItem('medicare-lang',lang)}catch(e){}applyLang();show(cur)});
  $('toreg').addEventListener('click',function(){$('regform').reset();go('register')});
  $('tologin').addEventListener('click',function(){go('login')});
  function renderMeds(){ $('today').textContent=new Date().toLocaleDateString(LOCALE[lang],{weekday:'long',day:'numeric',month:'long'});$('empty').hidden=meds.length>0;var now=hhmm(new Date());$('medlist').innerHTML=meds.map(function(m){var tag=m.taken_today?'<span class="tag ok">'+t('taken_today')+'</span>':(m.time<=now?'<span class="tag bad">'+t('not_taken')+'</span>':'<span class="tag wait">'+t('coming_up')+'</span>');return '<div class="med"><img src="'+(m.photo||PILL)+'" alt="'+esc(t('photo_of')+m.name)+'"><div class="info"><b>'+esc(m.name)+'</b><span class="muted" dir="ltr">'+m.time+'</span> · '+tag+'</div><div class="acts"><button class="btn alt sm" data-test="'+m.id+'" type="button">'+t('test_call')+'</button></div></div>'}).join('')}
  $('medlist').addEventListener('click',function(e){var ts=e.target.closest('[data-test]');if(ts)ring(meds.filter(function(m){return m.id==ts.getAttribute('data-test')})[0])});
  document.addEventListener('change',function(e){var inp=e.target;if(!inp.classList||!inp.classList.contains('photo'))return;var pv=inp.parentNode.querySelector('.prev'),f=inp.files&&inp.files[0];pv.hidden=true;if(!f)return;var r=new FileReader();r.onload=function(){var img=new Image();img.onload=function(){try{var s=320,c=document.createElement('canvas'),k=Math.min(img.width,img.height);c.width=c.height=s;c.getContext('2d').drawImage(img,(img.width-k)/2,(img.height-k)/2,k,k,0,0,s,s);c.toBlob(function(b){try{var dt=new DataTransfer();dt.items.add(new File([b],'photo.jpg',{type:'image/jpeg'}));inp.files=dt.files}catch(x){}pv.src=URL.createObjectURL(b);pv.hidden=false},'image/jpeg',.85)}catch(x){pv.src=r.result;pv.hidden=false}};img.src=r.result};r.readAsDataURL(f)});
  function renderPatients(){
    $('nopat').hidden=patients.length>0;
    $('patients').innerHTML=patients.map(function(p){
      var pct=p.expected?p.taken/p.expected:1;
      var tag=!p.expected?'<span class="tag">'+t('no_doses')+'</span>':(pct>=.85?'<span class="tag ok">'+t('on_track')+'</span>':(pct>=.5?'<span class="tag wait">'+t('check_in')+'</span>':'<span class="tag bad">'+t('missed')+'</span>'));
      var list=p.medicines.length?p.medicines.map(function(m){
        return '<div class="med" data-name="'+esc(m.name)+'" data-time="'+esc(m.time)+'"><img src="'+(m.photo||PILL)+'" alt="'+esc(t('photo_of')+m.name)+'"><div class="info"><b>'+esc(m.name)+'</b><span class="muted" dir="ltr">'+esc(m.time)+'</span></div><div class="acts"><button class="btn alt sm" data-edit="'+m.id+'" type="button">'+t('edit')+'</button><button class="btn danger sm" data-del="'+m.id+'" type="button">'+t('del')+'</button></div></div>'
      }).join(''):'<p class="muted" style="margin-bottom:.8rem">'+t('no_meds_doc')+'</p>';
      return '<section class="card pcard"><div class="head"><div><h3>'+esc(p.name)+'</h3><span class="muted" dir="ltr">'+esc(p.email)+'</span></div><div class="btns2"><span class="muted">'+t('th_7days')+': '+t('n_of_m',{a:p.taken,b:p.expected})+'</span> '+tag+'<button class="btn danger sm" data-delpat="'+p.id+'" type="button">'+t('del_pat')+'</button></div></div>'+
        '<details class="reset"><summary>'+t('reset_pw')+'</summary><form method="post"><input type="hidden" name="action" value="reset_password"><input type="hidden" name="user_id" value="'+p.id+'"><div><label for="rp'+p.id+'">'+t('new_pw')+'</label><input id="rp'+p.id+'" name="password" type="password" minlength="4" required dir="ltr" autocomplete="new-password"></div><button class="btn sm" type="submit">'+t('change_pw_btn')+'</button></form></details>'+
        list+
        '<form class="addmed" method="post" enctype="multipart/form-data"><input type="hidden" name="action" class="act" value="add_medicine"><input type="hidden" name="patient_id" value="'+p.id+'">'+
        '<div><label for="mn'+p.id+'">'+t('name')+'</label><input id="mn'+p.id+'" name="name" placeholder="'+esc(t('ph_name'))+'" required maxlength="60"></div>'+
        '<div><label for="mt'+p.id+'">'+t('time')+'</label><input id="mt'+p.id+'" name="time" type="time" required dir="ltr"></div>'+
        '<div><label for="mp'+p.id+'">'+t('photo')+'</label><input id="mp'+p.id+'" class="photo" name="photo" type="file" accept="image/*"><small class="muted keep" hidden>'+t('keep_photo')+'</small><img class="prev" alt="" hidden></div>'+
        '<div class="row"><button class="btn" type="submit">'+t('save_med')+'</button><button class="btn alt" type="button" data-cancel hidden>'+t('cancel')+'</button></div></form></section>'
    }).join('')
  }
  $('patients').addEventListener('click',function(e){
    var d=e.target.closest('[data-del]');if(d){postAction('delete_medicine',{medicine_id:d.getAttribute('data-del')});return}
    var dp=e.target.closest('[data-delpat]');if(dp){if(window.confirm(t('confirm_del_pat')))postAction('delete_patient',{patient_id:dp.getAttribute('data-delpat')});return}
    var cn=e.target.closest('[data-cancel]');if(cn){renderPatients();return}
    var ed=e.target.closest('[data-edit]');if(ed){
      var row=ed.closest('.med'),f=ed.closest('.pcard').querySelector('.addmed');
      f.querySelector('.act').value='update_medicine';
      var mi=f.querySelector('[name=medicine_id]');if(!mi){mi=document.createElement('input');mi.type='hidden';mi.name='medicine_id';f.appendChild(mi)}
      mi.value=ed.getAttribute('data-edit');
      f.querySelector('[name=name]').value=row.getAttribute('data-name');f.querySelector('[name=time]').value=row.getAttribute('data-time');
      f.querySelector('[type=submit]').textContent=t('save_changes');f.querySelector('[data-cancel]').hidden=false;f.querySelector('.keep').hidden=false;
      f.querySelector('[name=name]').focus();
    }
  });
  function renderAccounts(){$('accounts').innerHTML=accounts.map(function(a){var acts=a.role==='admin'?'':'<button class="btn alt sm" data-acc="'+a.id+'" type="button">'+t(a.active?'disable':'enable')+'</button><details class="reset"><summary>'+t('reset_pw')+'</summary><form method="post"><input type="hidden" name="action" value="reset_password"><input type="hidden" name="user_id" value="'+a.id+'"><div><label for="ap'+a.id+'">'+t('new_pw')+'</label><input id="ap'+a.id+'" name="password" type="password" minlength="4" required dir="ltr" autocomplete="new-password"></div><button class="btn sm" type="submit">'+t('change_pw_btn')+'</button></form></details>';return '<tr><td>'+esc(a.name)+'</td><td dir="ltr">'+esc(a.email)+'</td><td>'+t('role_'+a.role)+'</td><td><span class="tag '+(a.active?'ok':'bad')+'">'+t(a.active?'active':'disabled')+'</span></td><td>'+acts+'</td></tr>'}).join('')}
  $('accounts').addEventListener('click',function(e){var b=e.target.closest('[data-acc]');if(b)postAction('toggle_user',{user_id:b.getAttribute('data-acc')})});
  var current=null,ctx=null,ringTimer=null;
  function beep(){try{ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();var o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=660;o.connect(g);g.connect(ctx.destination);g.gain.setValueAtTime(.15,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.6);o.start();o.stop(ctx.currentTime+.6)}catch(e){}}
  function ring(m){if(!m||current)return;current=m;$('callpic').src=m.photo||PILL;$('callpic').alt=t('photo_of')+m.name;$('callname').textContent=m.name;$('calltime').textContent=t('call_time')+m.time;$('call').hidden=false;$('taken').focus();beep();ringTimer=setInterval(beep,2500);try{navigator.vibrate&&navigator.vibrate([300,150,300])}catch(e){}}
  function endCall(){clearInterval(ringTimer);$('call').hidden=true;current=null}
  $('taken').addEventListener('click',function(){if(!current)return;var m=current;endCall();postAction('taken',{medicine_id:m.id})});
  $('later').addEventListener('click',function(){var m=current;endCall();setTimeout(function(){ring(m)},5*60*1000)});
  var fired={};setInterval(function(){if(!user||user.role!=='patient'||current)return;var now=hhmm(new Date()),day=new Date().toDateString();meds.forEach(function(m){var k=day+'|'+m.id+'|'+m.time;if(m.time===now&&!m.taken_today&&!fired[k]){fired[k]=1;ring(m)}})},15000);
  applyLang();show(initial.view|| (user?user.role:'home'));
  var ET={login:'loginerr',register:'regerr',doctor:'docerr',admin:'adminerr'},OT={doctor:'docok',admin:'adminok'};
  if(initial.error&&ET[initial.view]&&$(ET[initial.view]))$(ET[initial.view]).textContent=t(initial.error);
  if(initial.ok&&OT[initial.view]&&$(OT[initial.view]))$(OT[initial.view]).textContent=t(initial.ok);

})();
