<?php
    header('Access-Control-Allow-Origin: *');
    header("Access-Control-Allow-Headers: Origin, X-Requested-With, Content-Type, Accept");
    header('Content-Type: application/json; charset=utf-8'); 

    require_once('../modelos/conexion.php');
    require_once('../modelos/producto.php');

    
    $control = $_GET['control'] ?? ''; 
    $producto = new producto($conexion);
    $vec = []; 

    switch ($control) {
        case 'consulta':
            $vec = $producto->consulta();
            break;

        case 'insertar':
            $json = file_get_contents('php://input');
            $params = json_decode($json);
            $vec = $producto->insertar($params);
            break;

        case 'editar':
            $json = file_get_contents('php://input');
            $id = $_GET['id']; 
            $params = json_decode($json);
            $vec = $producto->editar($id, $params);
            break;

        case 'eliminar':
            $id = $_GET['id']; 
            $vec = $producto->eliminar($id);
            break;
    }

    $datos = json_encode($vec);
    echo $datos;
?>