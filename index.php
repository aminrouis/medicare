<?php
session_set_cookie_params(['httponly'=>true,'samesite'=>'Lax']);
session_start();
mysqli_report(MYSQLI_REPORT_OFF);
$host='localhost'; $dbuser='root'; $dbpass=''; $dbname='medicare';
$conn=new mysqli($host,$dbuser,$dbpass,$dbname);
if($conn->connect_error){http_response_code(500);die('Database connection failed. Check config.php.');}
$conn->set_charset('utf8mb4');
const MAX_ATTEMPTS=5; const LOCK_MINUTES=5;
$conn->query('CREATE TABLE IF NOT EXISTS login_attempts (email VARCHAR(190) PRIMARY KEY, attempts INT NOT NULL DEFAULT 0, locked_until DATETIME NULL) ENGINE=InnoDB');
if(empty($_SESSION['csrf']))$_SESSION['csrf']=bin2hex(random_bytes(16));
function checkCsrf(){$t=$_POST['csrf']??'';if(!is_string($t)||!hash_equals((string)($_SESSION['csrf']??''),$t)){http_response_code(403);die('Invalid request. Reload the page and try again.');}}
function h($v){return htmlspecialchars((string)$v,ENT_QUOTES,'UTF-8');}
function goHome(){header('Location: index.php');exit;}
function loggedUser($conn){if(empty($_SESSION['uid']))return null;$id=(int)$_SESSION['uid'];$q=$conn->prepare('SELECT id,name,email,role,doctor_id,active FROM users WHERE id=? AND active=1');$q->bind_param('i',$id);$q->execute();$u=$q->get_result()->fetch_assoc();if(!$u)unset($_SESSION['uid']);return $u?:null;}
function requireRole($u,$role){if(!$u||$u['role']!==$role){http_response_code(403);die('Not allowed.');}}
function flashError($s){$_SESSION['medicare_error']=$s;}
function flashOk($s){$_SESSION['medicare_ok']=$s;}
function ownsPatient($conn,$did,$pid){$q=$conn->prepare("SELECT id FROM users WHERE id=? AND role='patient' AND doctor_id=?");$q->bind_param('ii',$pid,$did);$q->execute();return (bool)$q->get_result()->fetch_assoc();}
function savePhoto(){if(!isset($_FILES['photo'])||$_FILES['photo']['error']===UPLOAD_ERR_NO_FILE)return ['',''];$f=$_FILES['photo'];if($f['error']===UPLOAD_ERR_INI_SIZE||$f['error']===UPLOAD_ERR_FORM_SIZE||$f['size']>3*1024*1024)return ['','The photo is too large (3 MB maximum).'];if($f['error']!==UPLOAD_ERR_OK)return ['','The photo must be an image.'];$mime=(new finfo(FILEINFO_MIME_TYPE))->file($f['tmp_name']);$ext=['image/jpeg'=>'jpg','image/png'=>'png','image/gif'=>'gif','image/webp'=>'webp'][$mime]??'';if(!$ext)return ['','The photo must be an image.'];$name=bin2hex(random_bytes(16)).'.'.$ext;if(!move_uploaded_file($f['tmp_name'],__DIR__.'/photos/'.$name))return ['','The photo must be an image.'];return [$name,''];}
$u=loggedUser($conn);
if(isset($_GET['export']) && $_GET['export']==='csv'){requireRole($u,'admin');header('Content-Type: text/csv; charset=utf-8');header('Content-Disposition: attachment; filename="medicare_export.csv"');$f=fopen('php://output','w');fputcsv($f,['patient','doctor','medicine','time','day','taken_at']);$r=$conn->query("SELECT p.name pn,d.name dn,m.name mn,m.time t,l.day,l.taken_at FROM medicines m JOIN users p ON p.id=m.patient_id LEFT JOIN users d ON d.id=p.doctor_id LEFT JOIN intake_log l ON l.medicine_id=m.id ORDER BY p.name,m.time,l.day");while($row=$r->fetch_assoc())fputcsv($f,[$row['pn'],$row['dn']??'',$row['mn'],$row['t'],$row['day']??'',$row['taken_at']??'']);fclose($f);exit;}
if($_SERVER['REQUEST_METHOD']==='POST'){checkCsrf();
 $action=$_POST['action']??'';
 if($action==='login'){$email=strtolower(trim($_POST['email']??''));$password=$_POST['password']??'';$lockMsg='Too many failed attempts. Try again in '.LOCK_MINUTES.' minutes.';$q=$conn->prepare('SELECT attempts,(locked_until IS NOT NULL AND locked_until>NOW()) AS locked,(locked_until IS NOT NULL AND locked_until<=NOW()) AS expired FROM login_attempts WHERE email=?');$q->bind_param('s',$email);$q->execute();$la=$q->get_result()->fetch_assoc();if($la&&(int)$la['locked']){flashError($lockMsg);$_SESSION['show']='login';goHome();}$q=$conn->prepare('SELECT id,password_hash,active FROM users WHERE email=?');$q->bind_param('s',$email);$q->execute();$row=$q->get_result()->fetch_assoc();if(!$row||!password_verify($password,$row['password_hash'])){$n=(($la&&!(int)$la['expired'])?(int)$la['attempts']:0)+1;$q=$conn->prepare('INSERT INTO login_attempts(email,attempts,locked_until) VALUES(?,?,IF(?>='.MAX_ATTEMPTS.',NOW()+INTERVAL '.LOCK_MINUTES.' MINUTE,NULL)) ON DUPLICATE KEY UPDATE attempts=VALUES(attempts),locked_until=VALUES(locked_until)');$q->bind_param('sii',$email,$n,$n);$q->execute();flashError($n>=MAX_ATTEMPTS?$lockMsg:'Wrong email or password.');$_SESSION['show']='login';goHome();}if(!(int)$row['active']){flashError('This account is disabled.');$_SESSION['show']='login';goHome();}$q=$conn->prepare('DELETE FROM login_attempts WHERE email=?');$q->bind_param('s',$email);$q->execute();session_regenerate_id(true);$_SESSION['uid']=(int)$row['id'];goHome();}
 if($action==='register'){$name=trim($_POST['name']??'');$email=strtolower(trim($_POST['email']??''));$password=$_POST['password']??'';if(!$name||mb_strlen($name)>60||!filter_var($email,FILTER_VALIDATE_EMAIL)||strlen($password)<4){flashError('Enter a name, a valid email and a password (4+ characters).');$_SESSION['show']='register';goHome();}$role='doctor';$hash=password_hash($password,PASSWORD_DEFAULT);$q=$conn->prepare('INSERT INTO users(name,email,password_hash,role) VALUES(?,?,?,?)');$q->bind_param('ssss',$name,$email,$hash,$role);if(!$q->execute()){flashError('This email is already used.');$_SESSION['show']='register';goHome();}session_regenerate_id(true);$_SESSION['uid']=$q->insert_id;goHome();}
 if($action==='logout'){session_destroy();header('Location: index.php');exit;}
 $u=loggedUser($conn);
 if($action==='create_patient'){requireRole($u,'doctor');$name=trim($_POST['name']??'');$email=strtolower(trim($_POST['email']??''));$password=$_POST['password']??'';if(!$name||mb_strlen($name)>60||!filter_var($email,FILTER_VALIDATE_EMAIL)||strlen($password)<4){flashError('Enter a name, a valid email and a password (4+ characters).');goHome();}$role='patient';$hash=password_hash($password,PASSWORD_DEFAULT);$did=(int)$u['id'];$q=$conn->prepare('INSERT INTO users(name,email,password_hash,role,doctor_id) VALUES(?,?,?,?,?)');$q->bind_param('ssssi',$name,$email,$hash,$role,$did);if(!$q->execute())flashError('This email is already used.');goHome();}
 if($action==='add_medicine'){requireRole($u,'doctor');$pid=(int)($_POST['patient_id']??0);if(!ownsPatient($conn,(int)$u['id'],$pid)){http_response_code(403);die('Not allowed.');}$name=trim($_POST['name']??'');$time=$_POST['time']??'';if(!$name||mb_strlen($name)>60){flashError('Enter a medicine name (60 characters max).');goHome();}if(!preg_match('/^(?:[01]\d|2[0-3]):[0-5]\d$/',$time)){flashError('Time must look like 08:30.');goHome();}list($photo,$perr)=savePhoto();if($perr){flashError($perr);goHome();}$q=$conn->prepare('INSERT INTO medicines(patient_id,name,time,photo) VALUES(?,?,?,?)');$q->bind_param('isss',$pid,$name,$time,$photo);$q->execute();goHome();}
 if($action==='delete_medicine'){requireRole($u,'doctor');$mid=(int)($_POST['medicine_id']??0);$did=(int)$u['id'];$q=$conn->prepare('SELECT m.photo FROM medicines m JOIN users p ON p.id=m.patient_id WHERE m.id=? AND p.doctor_id=?');$q->bind_param('ii',$mid,$did);$q->execute();$m=$q->get_result()->fetch_assoc();if($m){$q=$conn->prepare('DELETE FROM medicines WHERE id=?');$q->bind_param('i',$mid);$q->execute();if($m['photo']&&is_file(__DIR__.'/photos/'.$m['photo']))unlink(__DIR__.'/photos/'.$m['photo']);}goHome();}
 if($action==='update_medicine'){requireRole($u,'doctor');$mid=(int)($_POST['medicine_id']??0);$did=(int)$u['id'];$q=$conn->prepare('SELECT m.photo FROM medicines m JOIN users p ON p.id=m.patient_id WHERE m.id=? AND p.doctor_id=?');$q->bind_param('ii',$mid,$did);$q->execute();$old=$q->get_result()->fetch_assoc();if(!$old){http_response_code(403);die('Not allowed.');}$name=trim($_POST['name']??'');$time=$_POST['time']??'';if(!$name||mb_strlen($name)>60){flashError('Enter a medicine name (60 characters max).');goHome();}if(!preg_match('/^(?:[01]\d|2[0-3]):[0-5]\d$/',$time)){flashError('Time must look like 08:30.');goHome();}list($photo,$perr)=savePhoto();if($perr){flashError($perr);goHome();}if($photo===''){$q=$conn->prepare('UPDATE medicines SET name=?,time=? WHERE id=?');$q->bind_param('ssi',$name,$time,$mid);$q->execute();}else{$q=$conn->prepare('UPDATE medicines SET name=?,time=?,photo=? WHERE id=?');$q->bind_param('sssi',$name,$time,$photo,$mid);$q->execute();if($old['photo']&&is_file(__DIR__.'/photos/'.$old['photo']))unlink(__DIR__.'/photos/'.$old['photo']);}goHome();}
 if($action==='delete_patient'){requireRole($u,'doctor');$pid=(int)($_POST['patient_id']??0);if(!ownsPatient($conn,(int)$u['id'],$pid)){http_response_code(403);die('Not allowed.');}$files=[];$q=$conn->prepare("SELECT photo FROM medicines WHERE patient_id=? AND photo IS NOT NULL AND photo<>''");$q->bind_param('i',$pid);$q->execute();$r=$q->get_result();while($m=$r->fetch_assoc())$files[]=$m['photo'];$q=$conn->prepare('SELECT email FROM users WHERE id=?');$q->bind_param('i',$pid);$q->execute();$pe=$q->get_result()->fetch_assoc();$q=$conn->prepare('DELETE FROM users WHERE id=?');$q->bind_param('i',$pid);$q->execute();foreach($files as $f)if(is_file(__DIR__.'/photos/'.$f))unlink(__DIR__.'/photos/'.$f);if($pe){$q=$conn->prepare('DELETE FROM login_attempts WHERE email=?');$q->bind_param('s',$pe['email']);$q->execute();}goHome();}
 if($action==='reset_password'){if(!$u||!in_array($u['role'],['doctor','admin'],true)){http_response_code(403);die('Not allowed.');}$tid=(int)($_POST['user_id']??0);$pw=$_POST['password']??'';$q=$conn->prepare('SELECT id,email,role,doctor_id FROM users WHERE id=?');$q->bind_param('i',$tid);$q->execute();$t=$q->get_result()->fetch_assoc();$allowed=$t&&(($u['role']==='admin'&&$t['role']!=='admin')||($u['role']==='doctor'&&$t['role']==='patient'&&(int)$t['doctor_id']===(int)$u['id']));if(!$allowed){http_response_code(403);die('Not allowed.');}if(strlen($pw)<4){flashError('The password must have at least 4 characters.');goHome();}$hash=password_hash($pw,PASSWORD_DEFAULT);$q=$conn->prepare('UPDATE users SET password_hash=? WHERE id=?');$q->bind_param('si',$hash,$tid);$q->execute();$q=$conn->prepare('DELETE FROM login_attempts WHERE email=?');$q->bind_param('s',$t['email']);$q->execute();flashOk('Password changed.');goHome();}
 if($action==='taken'){requireRole($u,'patient');$mid=(int)($_POST['medicine_id']??0);$q=$conn->prepare('SELECT id FROM medicines WHERE id=? AND patient_id=?');$q->bind_param('ii',$mid,$u['id']);$q->execute();if($q->get_result()->fetch_assoc()){$day=date('Y-m-d');$at=date('Y-m-d H:i:s');$q=$conn->prepare('INSERT IGNORE INTO intake_log(medicine_id,day,taken_at) VALUES(?,?,?)');$q->bind_param('iss',$mid,$day,$at);$q->execute();}goHome();}
 if($action==='toggle_user'){requireRole($u,'admin');$id=(int)($_POST['user_id']??0);if($id!==$u['id']){$q=$conn->prepare('UPDATE users SET active=1-active WHERE id=?');$q->bind_param('i',$id);$q->execute();}goHome();}
}
$u=loggedUser($conn);$view=$u?$u['role']:'home';if(!$u&&isset($_SESSION['show']))$view=$_SESSION['show'];unset($_SESSION['show']);$error=$_SESSION['medicare_error']??'';unset($_SESSION['medicare_error']);$ok=$_SESSION['medicare_ok']??'';unset($_SESSION['medicare_ok']);
$pageData=['user'=>$u,'view'=>$view,'error'=>$error,'ok'=>$ok,'csrf'=>$_SESSION['csrf'],'medicines'=>[],'patients'=>[],'accounts'=>[]];
if($u&&$u['role']==='patient'){$pid=(int)$u['id'];$q=$conn->prepare('SELECT m.*,EXISTS(SELECT 1 FROM intake_log l WHERE l.medicine_id=m.id AND l.day=?) taken_today FROM medicines m WHERE m.patient_id=? ORDER BY m.time');$today=date('Y-m-d');$q->bind_param('si',$today,$pid);$q->execute();$r=$q->get_result();while($m=$r->fetch_assoc())$pageData['medicines'][]=['id'=>(int)$m['id'],'name'=>$m['name'],'time'=>$m['time'],'photo'=>$m['photo']?'photos/'.rawurlencode($m['photo']):'','taken_today'=>(bool)$m['taken_today']];}
if($u&&$u['role']==='doctor'){$did=(int)$u['id'];$q=$conn->prepare("SELECT id,name,email FROM users WHERE role='patient' AND doctor_id=? ORDER BY name");$q->bind_param('i',$did);$q->execute();$r=$q->get_result();$since=date('Y-m-d',strtotime('-6 days'));while($p=$r->fetch_assoc()){$p['id']=(int)$p['id'];$p['medicines']=[];$p['expected']=0;$p['taken']=0;$pq=$conn->prepare('SELECT id,name,time,photo,UNIX_TIMESTAMP(created_at) cts FROM medicines WHERE patient_id=? ORDER BY time');$pq->bind_param('i',$p['id']);$pq->execute();$mr=$pq->get_result();while($m=$mr->fetch_assoc()){$p['medicines'][]=['id'=>(int)$m['id'],'name'=>$m['name'],'time'=>$m['time'],'photo'=>$m['photo']?'photos/'.rawurlencode($m['photo']):''];$lq=$conn->prepare('SELECT day FROM intake_log WHERE medicine_id=? AND day>=?');$lq->bind_param('is',$m['id'],$since);$lq->execute();$lr=$lq->get_result();$set=[];while($d=$lr->fetch_assoc())$set[$d['day']]=1;for($k=6;$k>=0;$k--){$day=date('Y-m-d',strtotime("-$k days"));$due=strtotime($day.' '.$m['time'].':00');$logged=isset($set[$day]);if($logged||($due>=(int)$m['cts']&&$due<=time())){$p['expected']++;if($logged)$p['taken']++;}}}$pageData['patients'][]=$p;}}
if($u&&$u['role']==='admin'){$r=$conn->query('SELECT id,name,email,role,active FROM users ORDER BY role,name');while($a=$r->fetch_assoc()){$a['id']=(int)$a['id'];$a['active']=(bool)$a['active'];$pageData['accounts'][]=$a;}}
?>
<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>MediCare</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Fraunces:opsz,wght@9..144,600&family=Cairo:wght@400;700&display=swap">
<link rel="stylesheet" href="css/style.css">
</head>
<body>
<div class="wrap">
  <nav>
    <button class="logo" id="home" type="button"><i></i>MediCare</button>
    <div class="row">
      <select id="lang" aria-label="Language">
        <option value="en">English</option>
        <option value="fr">Français</option>
        <option value="ar">العربية</option>
      </select>
      <div class="row" id="navbtns"></div>
    </div>
  </nav>

  <main id="v-home">
    <header class="hero">
      <div>
        <h1 data-i18n="hero_h1"></h1>
        <p class="lead" data-i18n="hero_lead"></p>
        <div class="row"><button class="btn" data-go="login" type="button" data-i18n="login"></button><a class="btn alt" href="#how" id="howlink" data-i18n="how_link"></a></div>
      </div>
      <div class="phone">
        <div class="lbl" data-i18n="calling"></div>
        <svg class="pic" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="50" fill="#dff1ef"/><g transform="rotate(-35 50 50)"><rect x="22" y="38" width="56" height="24" rx="12" fill="#fff" stroke="#0b7a75" stroke-width="3"/><path d="M50 38h16a12 12 0 0 1 0 24H50z" fill="#0b7a75"/></g></svg>
        <b>Metformin 500 mg</b>
        <p class="muted" data-i18n="ex_time"></p>
      </div>
    </header>
    <section id="how">
      <h2 data-i18n="how_h2"></h2>
      <ol class="steps">
        <li><h3 data-i18n="s1_h"></h3><p data-i18n="s1_p"></p></li>
        <li><h3 data-i18n="s2_h"></h3><p data-i18n="s2_p"></p></li>
        <li><h3 data-i18n="s3_h"></h3><p data-i18n="s3_p"></p></li>
        <li><h3 data-i18n="s4_h"></h3><p data-i18n="s4_p"></p></li>
      </ol>
    </section>
    <section><div class="band"><h2 data-i18n="ready_h2"></h2><button class="btn" data-go="login" type="button" data-i18n="login"></button></div></section>
  </main>

  <main id="v-login" hidden>
    <form class="card auth" id="loginform" method="post">
      <input type="hidden" name="action" value="login">
      <input type="hidden" name="csrf" value="<?php echo h($_SESSION['csrf']); ?>">
      <h2 data-i18n="login"></h2>
      <label for="email" data-i18n="email"></label>
      <input id="email" name="email" type="email" autocomplete="email" required dir="ltr">
      <label for="pass" data-i18n="password"></label>
      <input id="pass" name="password" type="password" autocomplete="current-password" required dir="ltr">
      <div class="err" id="loginerr" role="alert"></div>
      <p style="margin-top:.6rem"><button class="btn" type="submit" style="width:100%" data-i18n="login"></button></p>
      <p class="switch muted"><span data-i18n="no_acc"></span> <button type="button" id="toreg" data-i18n="create_one"></button></p>
      <p class="note"><span data-i18n="demo_admin"></span> <span dir="ltr">admin@medicare.com / admin123</span></p>
    </form>
  </main>

  <main id="v-register" hidden>
    <form class="card auth" id="regform" method="post">
      <input type="hidden" name="action" value="register">
      <input type="hidden" name="csrf" value="<?php echo h($_SESSION['csrf']); ?>">
      <h2 data-i18n="create_h2"></h2>
      <p class="muted" data-i18n="reg_note"></p>
      <label for="rname" data-i18n="fullname"></label>
      <input id="rname" name="name" autocomplete="name" required maxlength="60">
      <label for="remail" data-i18n="email"></label>
      <input id="remail" name="email" type="email" autocomplete="email" required dir="ltr">
      <label for="rpass" data-i18n="password"></label>
      <input id="rpass" name="password" type="password" autocomplete="new-password" minlength="4" required dir="ltr">
      <div class="err" id="regerr" role="alert"></div>
      <p style="margin-top:.6rem"><button class="btn" type="submit" style="width:100%" data-i18n="create_btn"></button></p>
      <p class="switch muted"><span data-i18n="have_acc"></span> <button type="button" id="tologin" data-i18n="login"></button></p>
    </form>
  </main>

  <main id="v-patient" hidden>
    <div class="apphead"><div><h2 style="margin:0" data-i18n="my_meds"></h2><p class="muted" id="today"></p></div></div>
    <div id="medlist"></div>
    <p class="muted" id="empty" hidden data-i18n="no_meds"></p>
  </main>

  <main id="v-doctor" hidden>
    <div class="apphead"><h2 style="margin:0" data-i18n="my_patients"></h2></div>
    <div class="err" id="docerr" role="alert"></div>
    <div class="ok" id="docok" role="status"></div>
    <form class="card" id="patform" method="post" style="margin-bottom:1.5rem">
      <input type="hidden" name="action" value="create_patient">
      <input type="hidden" name="csrf" value="<?php echo h($_SESSION['csrf']); ?>">
      <h3 data-i18n="add_pat"></h3>
      <p class="muted" data-i18n="pat_hint"></p>
      <div class="formrow">
        <div><label for="pname" data-i18n="fullname"></label><input id="pname" name="name" required maxlength="60" autocomplete="off"></div>
        <div><label for="pemail" data-i18n="email"></label><input id="pemail" name="email" type="email" required dir="ltr" autocomplete="off"></div>
        <div><label for="ppass" data-i18n="password"></label><input id="ppass" name="password" type="password" minlength="4" required dir="ltr" autocomplete="new-password"></div>
        <button class="btn" type="submit" data-i18n="create_pat_btn"></button>
      </div>
    </form>
    <p class="muted" id="nopat" hidden data-i18n="no_pat"></p>
    <div id="patients"></div>
  </main>

  <main id="v-admin" hidden>
    <div class="apphead"><h2 style="margin:0" data-i18n="accounts"></h2><a class="btn alt sm" href="?export=csv" data-i18n="export_csv"></a></div>
    <div class="err" id="adminerr" role="alert"></div>
    <div class="ok" id="adminok" role="status"></div>
    <div class="card tablewrap"><table>
      <thead><tr><th data-i18n="th_name"></th><th data-i18n="email"></th><th data-i18n="th_role"></th><th data-i18n="th_status"></th><th></th></tr></thead>
      <tbody id="accounts"></tbody></table></div>
  </main>

  <footer data-i18n="footer"></footer>
</div>

<div id="call" hidden role="alertdialog" aria-modal="true" aria-labelledby="callname">
  <div class="top" data-i18n="calling"></div>
  <div>
    <img class="pic" id="callpic" alt="">
    <h2 id="callname"></h2>
    <p id="calltime" style="font-size:1.3rem;opacity:.9"></p>
  </div>
  <div class="btns">
    <div><button class="round r" id="later" type="button" data-i18n-aria="aria_later">⏰</button><span class="cap" data-i18n="in5"></span></div>
    <div><button class="round g" id="taken" type="button" data-i18n-aria="aria_taken">✓</button><span class="cap" data-i18n="taken"></span></div>
  </div>
</div>

<script>window.MEDICARE_DATA = <?php echo json_encode($pageData, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE); ?>;</script>
<script src="js/script.js"></script>
</body>
</html>
