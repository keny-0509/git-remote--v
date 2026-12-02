<?php
class venta {
    //atributos
    private $conexion;

    public function __construct($conexion){
        $this->conexion = $conexion;
    }

    //metodos
    public function consulta(){
        $sql = "SELECT v.id_venta, v.fecha_venta, CONCAT(c.nombres, ' ', c.apellidos) AS cliente, p.nombre_producto, v.cantidad, v.total_pagado 
                FROM venta v 
                INNER JOIN cliente c ON v.id_cliente = c.id_cliente 
                INNER JOIN producto p ON v.id_producto = p.id_producto 
                ORDER BY v.fecha_venta DESC";
        
        $res = mysqli_query($this->conexion, $sql) or die('no encontro la tabla venta');

        $vec = [];
        while($row = mysqli_fetch_array($res)){
            $vec[] = $row;
        }

        return $vec;
    }

    public function insertar($params){
        $sql = "INSERT INTO venta(fecha_venta, id_cliente, id_producto, cantidad, total_pagado) 
                VALUES('$params->fecha_venta', $params->id_cliente, $params->id_producto, $params->cantidad, $params->total_pagado)";

        mysqli_query($this->conexion, $sql) or die('no inserto el registro');

        $vec = [];
        $vec['resultado'] = "OK";
        $vec['mensaje'] = "Se inserto del registro";

        return $vec;
    }

    public function editar($id, $params){
        $sql = "UPDATE venta SET fecha_venta = '$params->fecha_venta', id_cliente = $params->id_cliente, id_producto = $params->id_producto, cantidad = $params->cantidad, total_pagado = $params->total_pagado WHERE id_venta = $id";
        
        mysqli_query($this->conexion, $sql) or die('no edito el registro');

        $vec = [];
        $vec['resultado'] = "OK";
        $vec['mensaje'] = "Se edito el registro";

        return $vec;
    }
}
?>