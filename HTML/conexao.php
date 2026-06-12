<?php
// conexao.php
$host = "localhost";
$usuario = "root";
$senha = "";
$banco = "mydb";

$conn = new mysqli($host, $usuario, $senha, $banco);

if ($conn->connect_error) {
    die("Erro de conexão: " . $conn->connect_error);
}

$conn->set_charset("utf8");

function sanitize($data) {
    global $conn;
    return $conn->real_escape_string(trim($data));
}
?>