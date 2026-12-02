<?php

class producto{
    //atributos
    private $conexion;

    public function __construct($conexion){
        $this->conexion = $conexion;
    }

    //metodos
    public function consulta(){
        $sql = "SELECT p.id_producto, p.nombre_producto, p.precio, p.stock, c.nombre_categoria FROM producto p INNER JOIN categoria c ON p.id_categoria = c.id_categoria ORDER BY p.nombre_producto";
        $res = mysqli_query($this->conexion, $sql) or die('no encontro la tabla producto');

        $vec = [];

        while($row = mysqli_fetch_array($res)){
            $vec[] = $row;
        }

        return $vec;
    }

    public function eliminar($id){
        $sql = "DELETE FROM producto WHERE id_producto = $id";
        mysqli_query($this->conexion, $sql) or die('no elimino el registro');

        $vec = [];
        $vec['resultado'] = "OK";
        $vec['mensaje'] = "Se elimino del registro";

        return $vec;
    }

    public function insertar($params){
        $sql = "INSERT INTO producto(nombre_producto, precio, stock, id_categoria ) 
                VALUES('$params->nombre_producto', $params->precio, 
                $params->stock, $params->id_categoria)";

        mysqli_query($this->conexion, $sql) or die('no inserto el registro');

        $vec = [];
        $vec['resultado'] = "OK";
        $vec['mensaje'] = "Se inserto del registro";

        return $vec;
    }

    public function editar($id, $params){
        $sql = "UPDATE producto SET nombre_producto = '$params->nombre_producto', precio = $params->precio, stock = $params->stock WHERE id_producto = $id";
        
        mysqli_query($this->conexion, $sql) or die('no edito el registro');
        
        $vec = [];
        $vec['resultado'] = "OK";
        $vec['mensaje'] = "Se edito el registro";
        
        return $vec;
    }
}
?>