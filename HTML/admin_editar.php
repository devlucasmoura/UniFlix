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
        echo json_encode(['success' => false, 'error' => 'Acesso negado. Apenas administradores Master podem editar usuários.']);
        exit;
    }
}

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $id = isset($_POST['id']) ? intval($_POST['id']) : 0;
    $acao = isset($_POST['acao']) ? $_POST['acao'] : '';
    
    if ($acao == 'buscar') {
        // Buscar dados do usuário
        $sql = "SELECT id, nome_completo, cpf, email, perfil, telefone, endereco, data_nascimento 
                FROM cad WHERE id = ?";
        $stmt = $conn->prepare($sql);
        $stmt->bind_param("i", $id);
        $stmt->execute();
        $result = $stmt->get_result();
        
        if ($result->num_rows > 0) {
            $usuario = $result->fetch_assoc();
            echo json_encode(['success' => true, 'usuario' => $usuario]);
        } else {
            echo json_encode(['success' => false, 'error' => 'Usuário não encontrado']);
        }
        
        $stmt->close();
    } elseif ($acao == 'salvar') {
        // Atualizar dados do usuário
        $nome_completo = sanitize($_POST['nome_completo']);
        $cpf = sanitize($_POST['cpf']);
        $email = sanitize($_POST['email']);
        $perfil = sanitize($_POST['perfil']);
        $telefone = sanitize($_POST['telefone'] ?? '');
        $endereco = sanitize($_POST['endereco'] ?? '');
        
        // Remover formatação do CPF
        $cpf = preg_replace('/[^0-9]/', '', $cpf);
        
        $sql = "UPDATE cad SET 
                nome_completo = ?, 
                cpf = ?, 
                email = ?, 
                perfil = ?,
                telefone = ?,
                endereco = ?
                WHERE id = ?";
        
        $stmt = $conn->prepare($sql);
        $stmt->bind_param("ssssssi", $nome_completo, $cpf, $email, $perfil, $telefone, $endereco, $id);
        
        if ($stmt->execute()) {
            echo json_encode(['success' => true, 'message' => 'Usuário atualizado com sucesso']);
        } else {
            echo json_encode(['success' => false, 'error' => 'Erro ao atualizar usuário: ' . $conn->error]);
        }
        
        $stmt->close();
    } else {
        echo json_encode(['success' => false, 'error' => 'Ação inválida']);
    }
} else {
    echo json_encode(['success' => false, 'error' => 'Método não permitido']);
}

$conn->close();
?>

