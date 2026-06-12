<?php
session_start();
include 'conexao.php';

header('Content-Type: application/json');

// Verificar se o usuário está logado e é admin Master
if (!isset($_SESSION['usuario'])) {
    echo json_encode(['success' => false, 'error' => 'Você precisa estar logado']);
    exit;
}

// Verificar se é admin Master (verificar na sessão primeiro, depois no banco)
$perfil = isset($_SESSION['perfil']) ? $_SESSION['perfil'] : null;

if (!$perfil || ($perfil != 'admin' && $perfil != 'master')) {
    // Se não tem na sessão, verificar no banco
    $email = $_SESSION['usuario'];
    $sql_check = "SELECT perfil FROM cad WHERE email = ?";
    $stmt_check = $conn->prepare($sql_check);
    $stmt_check->bind_param("s", $email);
    $stmt_check->execute();
    $result_check = $stmt_check->get_result();
    
    if ($result_check->num_rows > 0) {
        $user = $result_check->fetch_assoc();
        $perfil = $user['perfil'];
        $_SESSION['perfil'] = $perfil; // Atualizar sessão
    }
    $stmt_check->close();
    
    if ($perfil != 'admin' && $perfil != 'master') {
        echo json_encode(['success' => false, 'error' => 'Acesso negado. Apenas administradores Master podem excluir usuários.']);
        exit;
    }
}

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $id = isset($_POST['id']) ? intval($_POST['id']) : 0;
    
    if ($id > 0) {
        $sql = "DELETE FROM cad WHERE id = ?";
        $stmt = $conn->prepare($sql);
        $stmt->bind_param("i", $id);
        
        if ($stmt->execute()) {
            echo json_encode(['success' => true, 'message' => 'Usuário excluído com sucesso']);
        } else {
            echo json_encode(['success' => false, 'error' => 'Erro ao excluir usuário: ' . $conn->error]);
        }
        
        $stmt->close();
    } else {
        echo json_encode(['success' => false, 'error' => 'ID inválido']);
    }
} else {
    echo json_encode(['success' => false, 'error' => 'Método não permitido']);
}

$conn->close();
?>

