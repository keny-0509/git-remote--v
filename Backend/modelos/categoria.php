<?php
class categoria {
    //atributos
    private $conexion;

    public function __construct($conexion){
        $this->conexion = $conexion;
    }

    //metodos
    public function consulta(){
        $sql = "SELECT * FROM categoria ORDER BY nombre_categoria";
        $res = mysqli_query($this->conexion, $sql) or die('no encontro la tabla categoria');

        $vec = [];
        while($row = mysqli_fetch_array($res)){
            $vec[] = $row;
        }

        return $vec;
    }

    public function eliminar($id){
        $sql = "DELETE FROM categoria WHERE id_categoria = $id";
        mysqli_query($this->conexion, $sql) or die('no elimino el registro');

        $vec = [];
        $vec['resultado'] = "OK";
        $vec['mensaje'] = "Se elimino del registro";

        return $vec;
    }

    public function insertar($params){
        $sql = "INSERT INTO categoria(nombre_categoria, descripcion) VALUES('$params->nombre_categoria', '$params->descripcion')";
        mysqli_query($this->conexion, $sql) or die('no inserto el registro');

        $vec = [];
        $vec['resultado'] = "OK";
        $vec['mensaje'] = "Se inserto del registro";

        return $vec;
    }

    public function editar($id, $params){
        $sql = "UPDATE categoria SET nombre_categoria = '$params->nombre_categoria', descripcion = '$params->descripcion' WHERE id_categoria = $id";
        mysqli_query($this->conexion, $sql) or die('no edito el registro');

        $vec = [];
        $vec['resultado'] = "OK";
        $vec['mensaje'] = "Se edito el registro";

        return $vec;
    }
}
?>