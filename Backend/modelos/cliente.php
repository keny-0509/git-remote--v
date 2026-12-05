<?php
class cliente {
    private $conexion;

    public function __construct($conexion){
        $this->conexion = $conexion;
    }

    public function consulta(){
        $sql = "SELECT * FROM cliente ORDER BY nombres";
        $res = mysqli_query($this->conexion, $sql);

        if (!$res) {
            return [
                'resultado' => 'ERROR',
                'mensaje' => 'No se pudo consultar la tabla cliente: ' . mysqli_error($this->conexion)
            ];
        }

        $vec = [];
        while($row = mysqli_fetch_assoc($res)){
            $vec[] = $row;
        }

        return $vec;
    }

    public function consulta2($id_cliente){
        $id = (int) $id_cliente;
        $sql = "SELECT * FROM cliente WHERE id_cliente = $id ORDER BY nombres";
        $res = mysqli_query($this->conexion, $sql);

        if (!$res) {
            return [
                'resultado' => 'ERROR',
                'mensaje' => 'No se pudo consultar el cliente: ' . mysqli_error($this->conexion)
            ];
        }

        $vec = [];
        while($row = mysqli_fetch_assoc($res)){
            $vec[] = $row;
        }

        return $vec;
    }

    public function eliminar($id){
        $idLimpio = (int) $id;
        $sql = "DELETE FROM cliente WHERE id_cliente = $idLimpio";
        $res = mysqli_query($this->conexion, $sql);

        if ($res) {
            return [
                'resultado' => 'OK',
                'mensaje' => 'Se elimino el registro'
            ];
        }

        return [
            'resultado' => 'ERROR',
            'mensaje' => 'No se elimino el registro: ' . mysqli_error($this->conexion)
        ];
    }

    public function insertar($params){
        $nombres   = mysqli_real_escape_string($this->conexion, trim($params->nombres ?? ''));
        $apellidos = mysqli_real_escape_string($this->conexion, trim($params->apellidos ?? ''));
        $correoRaw = trim($params->correo ?? '');
        $telefono  = mysqli_real_escape_string($this->conexion, trim($params->telefono ?? ''));

        if ($nombres === '') {
            return [
                'resultado' => 'ERROR',
                'mensaje' => 'El nombre del cliente es obligatorio'
            ];
        }

        if ($correoRaw === '') {
            $correoRaw = 'cliente.' . time() . '.' . random_int(100, 999) . '@lasdospalmas.local';
        } else {
            $correoCheck = mysqli_real_escape_string($this->conexion, $correoRaw);
            $existe = mysqli_query($this->conexion, "SELECT id_cliente FROM cliente WHERE correo = '$correoCheck' LIMIT 1");
            if ($existe && mysqli_num_rows($existe) > 0) {
                return [
                    'resultado' => 'ERROR',
                    'mensaje' => 'Ya existe un cliente registrado con ese correo electronico'
                ];
            }
        }

        $correo = mysqli_real_escape_string($this->conexion, $correoRaw);

        $sql = "INSERT INTO cliente (nombres, apellidos, correo, telefono)
                VALUES ('$nombres', '$apellidos', '$correo', '$telefono')";
        $res = mysqli_query($this->conexion, $sql);

        if ($res) {
            return [
                'resultado' => 'OK',
                'mensaje' => 'Cliente registrado correctamente',
                'id_cliente' => mysqli_insert_id($this->conexion)
            ];
        }

        return [
            'resultado' => 'ERROR',
            'mensaje' => 'No se inserto el registro: ' . mysqli_error($this->conexion)
        ];
    }

    public function editar($id, $params){
        $idLimpio  = (int) $id;
        $nombres   = mysqli_real_escape_string($this->conexion, trim($params->nombres ?? ''));
        $apellidos = mysqli_real_escape_string($this->conexion, trim($params->apellidos ?? ''));
        $correo    = mysqli_real_escape_string($this->conexion, trim($params->correo ?? ''));
        $telefono  = mysqli_real_escape_string($this->conexion, trim($params->telefono ?? ''));

        $sql = "UPDATE cliente
                SET nombres = '$nombres',
                    apellidos = '$apellidos',
                    correo = '$correo',
                    telefono = '$telefono'
                WHERE id_cliente = $idLimpio";
        $res = mysqli_query($this->conexion, $sql);

        if ($res) {
            return [
                'resultado' => 'OK',
                'mensaje' => 'Se edito el registro'
            ];
        }

        return [
            'resultado' => 'ERROR',
            'mensaje' => 'No se edito el registro: ' . mysqli_error($this->conexion)
        ];
    }
}
?>