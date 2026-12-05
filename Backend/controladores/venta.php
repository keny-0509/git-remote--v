<?php
    header('Access-Control-Allow-Origin: *');
    header("Access-Control-Allow-Headers: Origin, X-Requested-With, Content-Type, Accept");
    header('Content-Type: application/json; charset=utf-8');

    require_once('../modelos/conexion.php');
    require_once('../modelos/venta.php');

    $control = $_GET['control'] ?? '';
    $venta = new venta($conexion);
    $vec = [];

    switch ($control) {
        case 'consulta':
            $vec = $venta->consulta();
            break;

        case 'insertar':
            $json = file_get_contents('php://input');
            $params = json_decode($json);
            $vec = $venta->insertar($params);
            break;

        case 'editar':
            $json = file_get_contents('php://input');
            $id = $_GET['id'];
            $params = json_decode($json);
            $vec = $venta->editar($id, $params);
            break;

        case 'anular':
            $id = $_GET['id'];
            $vec = $venta->anular($id);
            break;

        default:
            $vec = [
                'resultado' => 'ERROR',
                'mensaje' => 'Accion no permitida o no especificada para ventas'
            ];
            break;
    }

    echo json_encode($vec);
?>