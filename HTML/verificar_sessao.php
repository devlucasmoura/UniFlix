<?php

session_start();
header('Content-Type: application/json');

$response = [
    'logado' => false,
    'perfil' => '',
    'usuario' => '',
    'nome' => '',
    'session_data' => $_SESSION, // ← MOSTRA TODOS OS DADOS DA SESSÃO
    'error' => ''
];

try {
    if (isset($_SESSION['usuario']) && isset($_SESSION['nome'])) {
        $response['logado'] = true;
        $response['usuario'] = $_SESSION['usuario'];
        $response['nome'] = $_SESSION['nome'];
        $response['perfil'] = $_SESSION['perfil'] ?? 'perfil_nao_encontrado';
        
    } else {
        $response['error'] = 'Usuário não logado - sessão vazia';
    }
} catch (Exception $e) {
    $response['error'] = 'Erro ao verificar sessão: ' . $e->getMessage();
}

echo json_encode($response, JSON_UNESCAPED_UNICODE);
?>