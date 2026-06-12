<?php
session_start();
include 'conexao.php';

header('Content-Type: application/json; charset=utf-8');

// Verificar se o usuário está logado
if (!isset($_SESSION['usuario']) || !isset($_SESSION['id'])) {
    echo json_encode([
        'success' => false,
        'message' => 'Você precisa estar logado para alterar a senha.'
    ]);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $senha_atual = $_POST['senha_atual'] ?? '';
    $nova_senha = $_POST['nova_senha'] ?? '';
    $confirma_nova_senha = $_POST['confirma_nova_senha'] ?? '';
    
    // Validações
    if (empty($senha_atual) || empty($nova_senha) || empty($confirma_nova_senha)) {
        echo json_encode([
            'success' => false,
            'message' => 'Todos os campos são obrigatórios.'
        ]);
        exit;
    }

    // Validar nova senha: 8 caracteres alfabéticos
    if (strlen($nova_senha) !== 8) {
        echo json_encode([
            'success' => false,
            'message' => 'A nova senha deve ter exatamente 8 caracteres.'
        ]);
        exit;
    }

    if (!preg_match('/^[A-Za-zÀ-ú]+$/', $nova_senha)) {
        echo json_encode([
            'success' => false,
            'message' => 'A nova senha deve conter apenas letras (8 caracteres alfabéticos).'
        ]);
        exit;
    }

    if ($nova_senha !== $confirma_nova_senha) {
        echo json_encode([
            'success' => false,
            'message' => 'As senhas não coincidem.'
        ]);
        exit;
    }

    // Buscar usuário no banco
    $user_id = $_SESSION['id'];
    $sql = "SELECT senha FROM cad WHERE id = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows === 0) {
        echo json_encode([
            'success' => false,
            'message' => 'Usuário não encontrado.'
        ]);
        exit;
    }

    $usuario = $result->fetch_assoc();

    // Verificar senha atual
    if (!password_verify($senha_atual, $usuario['senha'])) {
        echo json_encode([
            'success' => false,
            'message' => 'Senha atual incorreta.'
        ]);
        exit;
    }

    // Criptografar nova senha
    $nova_senha_hash = password_hash($nova_senha, PASSWORD_DEFAULT);

    // Atualizar senha no banco
    $sql_update = "UPDATE cad SET senha = ? WHERE id = ?";
    $stmt_update = $conn->prepare($sql_update);
    $stmt_update->bind_param("si", $nova_senha_hash, $user_id);

    if ($stmt_update->execute()) {
        echo json_encode([
            'success' => true,
            'message' => 'Senha alterada com sucesso!'
        ]);
    } else {
        echo json_encode([
            'success' => false,
            'message' => 'Erro ao atualizar senha no banco de dados.'
        ]);
    }

    $stmt_update->close();
    $stmt->close();
} else {
    echo json_encode([
        'success' => false,
        'message' => 'Método não permitido.'
    ]);
}

$conn->close();
?>

