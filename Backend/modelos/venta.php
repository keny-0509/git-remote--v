<?php
class venta {
    private $conexion;

    public function __construct($conexion){
        $this->conexion = $conexion;
    }

    public function consulta(){
        $sql = "SELECT v.id_venta, v.fecha_venta, v.id_cliente, v.id_producto,
                       CONCAT(c.nombres, ' ', c.apellidos) AS cliente,
                       p.nombre_producto, v.cantidad, v.total_pagado, v.estado
                FROM venta v
                INNER JOIN cliente c ON v.id_cliente = c.id_cliente
                INNER JOIN producto p ON v.id_producto = p.id_producto
                ORDER BY v.id_venta DESC";

        $res = mysqli_query($this->conexion, $sql) or die('no encontro la tabla venta');

        $vec = [];
        while($row = mysqli_fetch_assoc($res)){
            $vec[] = $row;
        }
        return $vec;
    }

    public function insertar($params){
        $sql = "INSERT INTO venta(fecha_venta, id_cliente, id_producto, cantidad, total_pagado, estado)
                VALUES('$params->fecha_venta', $params->id_cliente, $params->id_producto, $params->cantidad, $params->total_pagado, 'COMPLETADA')";
        mysqli_query($this->conexion, $sql) or die('no inserto el registro');

        $sqlStock = "UPDATE producto SET stock = stock - $params->cantidad WHERE id_producto = $params->id_producto";
        mysqli_query($this->conexion, $sqlStock);

        return ['resultado' => 'OK', 'mensaje' => 'Se registro la venta correctamente'];
    }

    public function editar($id, $params){
        $sql = "UPDATE venta
                SET fecha_venta = '$params->fecha_venta',
                    id_cliente = $params->id_cliente,
                    id_producto = $params->id_producto,
                    cantidad = $params->cantidad,
                    total_pagado = $params->total_pagado
                WHERE id_venta = $id";
        mysqli_query($this->conexion, $sql) or die('no edito el registro');

        return ['resultado' => 'OK', 'mensaje' => 'Se actualizo la venta correctamente'];
    }

    public function anular($id){
        $sqlInfo = "SELECT id_producto, cantidad, estado FROM venta WHERE id_venta = $id";
        $resInfo = mysqli_query($this->conexion, $sqlInfo);
        $datos = mysqli_fetch_assoc($resInfo);

        if (!$datos) {
            return ['resultado' => 'ERROR', 'mensaje' => 'Venta no encontrada'];
        }

        if ($datos['estado'] === 'ANULADA') {
            return ['resultado' => 'ERROR', 'mensaje' => 'Esta venta ya se encuentra anulada'];
        }

        $sql = "UPDATE venta SET estado = 'ANULADA' WHERE id_venta = $id";
        mysqli_query($this->conexion, $sql) or die('no anulo la venta');

        $idProducto = $datos['id_producto'];
        $cantidad = $datos['cantidad'];
        $sqlStock = "UPDATE producto SET stock = stock + $cantidad WHERE id_producto = $idProducto";
        mysqli_query($this->conexion, $sqlStock);

        return ['resultado' => 'OK', 'mensaje' => 'Venta anulada y stock devuelto al inventario'];
    }
}
?>
