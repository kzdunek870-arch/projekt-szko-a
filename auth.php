<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
session_set_cookie_params(['httponly'=>true,'secure'=>!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off','samesite'=>'Lax']);
session_start();
date_default_timezone_set('Europe/Warsaw');
function respond(array $data, int $status=200): never { http_response_code($status); echo json_encode($data, JSON_UNESCAPED_UNICODE); exit; }
try {
  $pdo = new PDO('mysql:host=localhost;dbname=testuj_polske;charset=utf8mb4','root','',[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC]);
} catch (PDOException $e) { respond(['success'=>false,'message'=>'Nie można połączyć się z bazą. Sprawdź MySQL i dane połączenia w auth.php.'],500); }
$pdo->exec("CREATE TABLE IF NOT EXISTS user_stats (
  user_id INT NOT NULL PRIMARY KEY,
  points INT NOT NULL DEFAULT 0,
  solved INT NOT NULL DEFAULT 0,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_user_stats_points (points)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");

// Pula pytań do codziennego quizu. Pytanie zmienia się automatycznie każdego dnia.
$dailyQuestions = [
  ['q'=>'W którym roku Polska przystąpiła do Unii Europejskiej?','a'=>['1999','2004','2007','2010'],'correct'=>1,'info'=>'Polska stała się członkiem Unii Europejskiej 1 maja 2004 roku.'],
  ['q'=>'Które miasto było pierwszą stolicą Polski?','a'=>['Gniezno','Kraków','Warszawa','Poznań'],'correct'=>0,'info'=>'Gniezno było jednym z najważniejszych ośrodków wczesnopiastowskich i pierwszą stolicą Polski.'],
  ['q'=>'Jak nazywa się najdłuższa rzeka w Polsce?','a'=>['Odra','Warta','Wisła','Bug'],'correct'=>2,'info'=>'Wisła jest najdłuższą rzeką Polski.'],
  ['q'=>'Kto jest autorem „Pana Tadeusza”?','a'=>['Juliusz Słowacki','Adam Mickiewicz','Henryk Sienkiewicz','Bolesław Prus'],'correct'=>1,'info'=>'„Pan Tadeusz” to epopeja narodowa napisana przez Adama Mickiewicza.'],
  ['q'=>'Ile województw ma Polska?','a'=>['14','15','16','17'],'correct'=>2,'info'=>'Polska jest podzielona na 16 województw.'],
  ['q'=>'W którym roku odbyła się bitwa pod Grunwaldem?','a'=>['1025','1410','1525','1683'],'correct'=>1,'info'=>'Bitwa pod Grunwaldem odbyła się 15 lipca 1410 roku.'],
  ['q'=>'Jakie morze znajduje się na północy Polski?','a'=>['Morze Czarne','Morze Północne','Morze Bałtyckie','Morze Adriatyckie'],'correct'=>2,'info'=>'Polska ma dostęp do Morza Bałtyckiego.'],
  ['q'=>'Jak nazywa się najwyższy szczyt Polski?','a'=>['Śnieżka','Rysy','Giewont','Babia Góra'],'correct'=>1,'info'=>'Najwyższy punkt Polski znajduje się na Rysach i ma 2499 m n.p.m.'],
  ['q'=>'Kto był pierwszym koronowanym królem Polski?','a'=>['Mieszko I','Bolesław Chrobry','Kazimierz Wielki','Władysław Jagiełło'],'correct'=>1,'info'=>'Bolesław Chrobry został koronowany w 1025 roku.'],
  ['q'=>'Jaka jest stolica województwa małopolskiego?','a'=>['Kraków','Tarnów','Nowy Sącz','Zakopane'],'correct'=>0,'info'=>'Stolicą województwa małopolskiego jest Kraków.'],
  ['q'=>'Który park narodowy słynie z ruchomych wydm?','a'=>['Biebrzański','Tatrzański','Słowiński','Ojcowski'],'correct'=>2,'info'=>'Ruchome wydmy są charakterystyczną atrakcją Słowińskiego Parku Narodowego.'],
  ['q'=>'W którym roku uchwalono Konstytucję 3 maja?','a'=>['1772','1791','1795','1918'],'correct'=>1,'info'=>'Konstytucję 3 maja uchwalono w 1791 roku.'],
  ['q'=>'Jak nazywa się polski hymn narodowy?','a'=>['Rota','Bogurodzica','Mazurek Dąbrowskiego','Warszawianka'],'correct'=>2,'info'=>'Polskim hymnem narodowym jest Mazurek Dąbrowskiego.'],
  ['q'=>'Które miasto słynie z pierników?','a'=>['Toruń','Sopot','Opole','Kielce'],'correct'=>0,'info'=>'Toruń jest znany z wielowiekowej tradycji wypiekania pierników.']
];

$action = $_GET['action'] ?? '';
$data = $_SERVER['REQUEST_METHOD'] === 'POST' ? (json_decode(file_get_contents('php://input'), true) ?? []) : [];

$dailyDate = date('Y-m-d');
$dayNumber = (int) floor(strtotime($dailyDate . ' 00:00:00') / 86400);
$dailyQuestion = $dailyQuestions[$dayNumber % count($dailyQuestions)];

$pdo->exec("CREATE TABLE IF NOT EXISTS daily_quiz_attempts (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  quiz_date DATE NOT NULL,
  selected_answer TINYINT NOT NULL,
  is_correct TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uniq_user_daily_quiz (user_id, quiz_date),
  INDEX idx_daily_quiz_date (quiz_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");

if ($action === 'daily_quiz') {
  if (empty($_SESSION['user']['id'])) {
    respond(['success'=>true,'loggedIn'=>false,'date'=>$dailyDate,'question'=>$dailyQuestion['q'],'answers'=>$dailyQuestion['a']]);
  }
  $dailyCheck = $pdo->prepare('SELECT selected_answer, is_correct FROM daily_quiz_attempts WHERE user_id=? AND quiz_date=? LIMIT 1');
  $dailyCheck->execute([(int)$_SESSION['user']['id'], $dailyDate]);
  $previous = $dailyCheck->fetch();
  $payload = ['success'=>true,'loggedIn'=>true,'date'=>$dailyDate,'question'=>$dailyQuestion['q'],'answers'=>$dailyQuestion['a'],'completed'=>(bool)$previous];
  if ($previous) {
    $payload['isCorrect'] = (bool)$previous['is_correct'];
    $payload['selectedAnswer'] = (int)$previous['selected_answer'];
    $payload['correctAnswer'] = (int)$dailyQuestion['correct'];
    $payload['info'] = $dailyQuestion['info'];
  }
  respond($payload);
}

if ($action === 'daily_quiz_answer') {
  if (empty($_SESSION['user']['id'])) respond(['success'=>false,'message'=>'Zaloguj się, aby rozwiązać quiz dnia i zapisać wynik.'],401);
  $selected = $data['answer'] ?? null;
  if (!is_int($selected) || $selected < 0 || $selected >= count($dailyQuestion['a'])) {
    respond(['success'=>false,'message'=>'Wybierz jedną z dostępnych odpowiedzi.'],422);
  }
  $userId = (int)$_SESSION['user']['id'];
  $isCorrect = $selected === $dailyQuestion['correct'];
  try {
    $pdo->beginTransaction();
    $saveDaily = $pdo->prepare('INSERT INTO daily_quiz_attempts (user_id, quiz_date, selected_answer, is_correct) VALUES (?, ?, ?, ?)');
    $saveDaily->execute([$userId, $dailyDate, $selected, $isCorrect ? 1 : 0]);
    $savePoints = $pdo->prepare('INSERT INTO user_stats (user_id, points, solved) VALUES (?, ?, 1) ON DUPLICATE KEY UPDATE points=points+VALUES(points), solved=solved+1');
    $savePoints->execute([$userId, $isCorrect ? 1 : 0]);
    $pdo->commit();
  } catch (PDOException $e) {
    if ($pdo->inTransaction()) $pdo->rollBack();
    if ($e->getCode() === '23000') respond(['success'=>false,'message'=>'Dzisiejszy quiz został już przez Ciebie rozwiązany.'],409);
    throw $e;
  }
  respond(['success'=>true,'isCorrect'=>$isCorrect,'correctAnswer'=>(int)$dailyQuestion['correct'],'info'=>$dailyQuestion['info'],'message'=>$isCorrect ? 'Brawo! Zdobywasz 1 punkt.' : 'Tym razem się nie udało. Spróbuj jutro!']);
}


if ($action === 'profile') {
  if (empty($_SESSION['user']['id'])) respond(['success'=>false,'message'=>'Zaloguj się, aby zobaczyć profil.'],401);
  $userId = (int)$_SESSION['user']['id'];
  $stmt = $pdo->prepare("SELECT u.id, u.username, u.email, u.role, COALESCE(s.points,0) AS points, COALESCE(s.solved,0) AS solved FROM users u LEFT JOIN user_stats s ON s.user_id=u.id WHERE u.id=? LIMIT 1");
  $stmt->execute([$userId]);
  $profile = $stmt->fetch();
  if (!$profile) respond(['success'=>false,'message'=>'Nie znaleziono użytkownika.'],404);
  $ranking = $pdo->query("SELECT u.id FROM users u LEFT JOIN user_stats s ON s.user_id=u.id ORDER BY COALESCE(s.points,0) DESC, COALESCE(s.solved,0) DESC, u.username ASC")->fetchAll();
  $rank = null;
  foreach ($ranking as $index => $entry) {
    if ((int)$entry['id'] === $userId) { $rank = $index + 1; break; }
  }
  respond(['success'=>true,'profile'=>[
    'username'=>$profile['username'], 'email'=>$profile['email'], 'role'=>$profile['role'],
    'points'=>(int)$profile['points'], 'solved'=>(int)$profile['solved'], 'rank'=>$rank
  ]]);
}

if ($action === 'me') respond(['success'=>true,'user'=>$_SESSION['user'] ?? null]);
if ($action === 'leaderboard') {
  $rows=$pdo->query('SELECT u.username, s.points, s.solved FROM user_stats s JOIN users u ON u.id=s.user_id ORDER BY s.points DESC, s.solved DESC, u.username ASC LIMIT 20')->fetchAll();
  respond(['success'=>true,'entries'=>$rows]);
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') respond(['success'=>false,'message'=>'Nieprawidłowa metoda żądania.'],405);
if ($action === 'register') {
  $username=trim($data['username'] ?? ''); $email=trim($data['email'] ?? ''); $password=$data['password'] ?? '';
  if (mb_strlen($username)<3 || mb_strlen($username)>40) respond(['success'=>false,'message'=>'Login musi mieć od 3 do 40 znaków.'],422);
  if (!filter_var($email,FILTER_VALIDATE_EMAIL) || strlen($email)>190) respond(['success'=>false,'message'=>'Podaj prawidłowy adres e-mail.'],422);
  if (strlen($password)<8) respond(['success'=>false,'message'=>'Hasło musi mieć co najmniej 8 znaków.'],422);
  $check=$pdo->prepare('SELECT id FROM users WHERE username=? OR email=? LIMIT 1'); $check->execute([$username,$email]);
  if ($check->fetch()) respond(['success'=>false,'message'=>'Ten login lub e-mail jest już zajęty.'],409);
  $insert=$pdo->prepare('INSERT INTO users (username,email,password_hash) VALUES (?,?,?)'); $insert->execute([$username,$email,password_hash($password,PASSWORD_DEFAULT)]);
  session_regenerate_id(true); $_SESSION['user']=['id'=>(int)$pdo->lastInsertId(),'username'=>$username,'email'=>$email,'role'=>'user'];
  respond(['success'=>true,'message'=>'Konto zostało utworzone.','user'=>$_SESSION['user']]);
}
if ($action === 'login') {
  $login=trim($data['login'] ?? ''); $password=$data['password'] ?? '';
  $query=$pdo->prepare('SELECT id,username,email,password_hash,role FROM users WHERE username=? OR email=? LIMIT 1'); $query->execute([$login,$login]); $user=$query->fetch();
  if (!$user || !password_verify($password,$user['password_hash'])) respond(['success'=>false,'message'=>'Nieprawidłowy login, e-mail lub hasło.'],401);
  session_regenerate_id(true); $_SESSION['user']=['id'=>(int)$user['id'],'username'=>$user['username'],'email'=>$user['email'],'role'=>$user['role']];
  respond(['success'=>true,'message'=>'Zalogowano pomyślnie.','user'=>$_SESSION['user']]);
}
if ($action === 'add_score') {
  if (empty($_SESSION['user']['id'])) respond(['success'=>false,'message'=>'Zaloguj się, aby zapisywać punkty w rankingu.'],401);
  $points=$data['points'] ?? null;
  if (!is_int($points) || $points < 0 || $points > 5) respond(['success'=>false,'message'=>'Nieprawidłowa liczba punktów.'],422);
  $stmt=$pdo->prepare('INSERT INTO user_stats (user_id, points, solved) VALUES (?, ?, 1) ON DUPLICATE KEY UPDATE points=points+VALUES(points), solved=solved+1');
  $stmt->execute([(int)$_SESSION['user']['id'],$points]);
  respond(['success'=>true,'message'=>'Wynik zapisany w rankingu.']);
}
if ($action === 'logout') { $_SESSION=[]; if (ini_get('session.use_cookies')) { $p=session_get_cookie_params(); setcookie(session_name(),'', ['expires'=>time()-42000,'path'=>$p['path'],'domain'=>$p['domain'],'secure'=>$p['secure'],'httponly'=>$p['httponly'],'samesite'=>$p['samesite']]); } session_destroy(); respond(['success'=>true,'message'=>'Wylogowano.']); }
respond(['success'=>false,'message'=>'Nieznana operacja.'],404);
