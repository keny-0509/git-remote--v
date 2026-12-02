<?php
class cliente {
    private $conexion;

    public function __construct($conexion){
        $this->conexion = $conexion;
    }

    //metodos
    public function consulta(){
        $sql = "SELECT * FROM cliente ORDER BY nombres";
        $res = mysqli_query($this->conexion, $sql) or die('no encontro la tabla cliente');

        $vec = [];
        while($row = mysqli_fetch_array($res)){
            $vec[] = $row;
        }

        return $vec;
    }

    public function consulta2($id_cliente){
        $sql = "SELECT * FROM cliente WHERE id_cliente = $id_cliente ORDER BY nombres";
        $res = mysqli_query($this->conexion, $sql) or die('no encontro la tabla cliente');

        $vec = [];
        while($row = mysqli_fetch_array($res)){
            $vec[] = $row;
        }

        return $vec;
    }

    public function eliminar($id){
        $sql = "DELETE FROM cliente WHERE id_cliente = $id";
        mysqli_query($this->conexion, $sql) or die('no elimino el registro');

        $vec = [];
        $vec['resultado'] = "OK";
        $vec['mensaje'] = "Se elimino del registro";

        return $vec;
    }

    public function insertar($params){
        $sql = "INSERT INTO cliente (nombres, apellidos, correo, telefono) VALUES ('$params->nombres', '$params->apellidos', '$params->correo', '$params->telefono')";
        mysqli_query($this->conexion, $sql) or die('no inserto el registro');

        $vec = [];
        $vec['resultado'] = "OK";
        $vec['mensaje'] = "Se inserto del registro";

        return $vec;
    }

    public function editar($id, $params){
        $sql = "UPDATE cliente SET nombres = '$params->nombres', apellidos = '$params->apellidos', correo = '$params->correo', telefono = '$params->telefono' WHERE id_cliente = $id";
        mysqli_query($this->conexion, $sql) or die('no edito el registro');

        $vec = [];
        $vec['resultado'] = "OK";
        $vec['mensaje'] = "Se edito el registro";

        return $vec;
    }
}
?>
