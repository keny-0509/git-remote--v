<?php
$servidor = "localhost";
$usuario = "root";
$clave = "";
$bd = "db_minimarket_taller";

$conexion = mysqli_connect($servidor, $usuario, $clave) or die('No se conecto a mysql');
mysqli_select_db($conexion, $bd) or die('no se conecto a la base de datos db_minimarket_taller');
mysqli_set_charset($conexion, 'utf8');
