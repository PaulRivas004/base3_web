<?php
header('Content-Type: application/json; charset=utf-8');
function salir(bool $ok,int $code=200){http_response_code($code);echo json_encode(['ok'=>$ok]);exit;}
if($_SERVER['REQUEST_METHOD']!=='POST') salir(false,405);
if(!empty($_POST['website'])) salir(true); // trampa anti-bots
$campo=fn($k,$max)=>mb_substr(trim(is_string($_POST[$k]??null)?$_POST[$k]:''),0,$max);
$nombre=$campo('nombre',80);$contacto=$campo('contacto',120);$mensaje=$campo('mensaje',2000);
if($nombre===''||$contacto===''||$mensaje==='') salir(false,422);
$servicios=implode(', ',array_filter((array)($_POST['s']??[]),'is_string'));
$cuerpo="Nombre: $nombre\nContacto: $contacto\nInterés: $servicios\n\n$mensaje";
$cab=['From'=>'Web Base 3 <info@base3sv.com>','Content-Type'=>'text/plain; charset=utf-8'];
if(filter_var($contacto,FILTER_VALIDATE_EMAIL)) $cab['Reply-To']=$contacto;
$ok=mail('info@base3sv.com','=?UTF-8?B?'.base64_encode('Contacto desde la web').'?=',$cuerpo,$cab);
salir($ok,$ok?200:500);
