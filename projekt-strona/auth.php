<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
session_set_cookie_params(['httponly'=>true,'secure'=>!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off','samesite'=>'Lax']);
session_start();
function respond(array $data, int $status=200): never { http_response_code($status); echo json_encode($data, JSON_UNESCAPED_UNICODE); exit; }
try {
  $pdo = new PDO('mysql:host=localhost;dbname=testuj_polske;charset=utf8mb4','root','',[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC]);
} catch (PDOException $e) { respond(['success'=>false,'message'=>'Nie można połączyć się z bazą. Sprawdź MySQL i dane połączenia w auth.php.'],500); }
$action = $_GET['action'] ?? '';
if ($action === 'me') respond(['success'=>true,'user'=>$_SESSION['user'] ?? null]);
if ($_SERVER['REQUEST_METHOD'] !== 'POST') respond(['success'=>false,'message'=>'Nieprawidłowa metoda żądania.'],405);
$data = json_decode(file_get_contents('php://input'),true) ?? [];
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
if ($action === 'logout') { $_SESSION=[]; if (ini_get('session.use_cookies')) { $p=session_get_cookie_params(); setcookie(session_name(),'', ['expires'=>time()-42000,'path'=>$p['path'],'domain'=>$p['domain'],'secure'=>$p['secure'],'httponly'=>$p['httponly'],'samesite'=>$p['samesite']]); } session_destroy(); respond(['success'=>true,'message'=>'Wylogowano.']); }
respond(['success'=>false,'message'=>'Nieznana operacja.'],404);
