<?php
session_start();
include 'conexao.php';

header('Content-Type: application/json; charset=utf-8');

// Verificar se o usuário está logado e é Master (apenas Master pode acessar)
if (!isset($_SESSION['usuario']) || $_SESSION['perfil'] != 'master') {
    echo json_encode([
        'error' => 'Acesso negado. Apenas usuários Master podem consultar os logs.',
        'logs' => []
    ]);
    exit;
}

try {
    $search = isset($_GET['search']) ? sanitize($_GET['search']) : '';
    $filter_type = isset($_GET['filter_type']) ? sanitize($_GET['filter_type']) : 'all'; // all, nome, cpf
    $page = isset($_GET['page']) ? max(1, intval($_GET['page'])) : 1;
    $limit = 15; // 15 logs por página
    $offset = ($page - 1) * $limit;
    
    // Verificar se a tabela existe, se não existir, criar
    $check_table = "SHOW TABLES LIKE 'logs_2fa'";
    $table_exists = $conn->query($check_table)->num_rows > 0;
    
    if (!$table_exists) {
        // Criar tabela automaticamente
        $create_table = "CREATE TABLE IF NOT EXISTS logs_2fa (
            id INT AUTO_INCREMENT PRIMARY KEY,
            usuario_id INT NOT NULL,
            nome_usuario VARCHAR(255) NOT NULL,
            cpf VARCHAR(14) NOT NULL,
            tipo_2fa VARCHAR(50) NOT NULL,
            status VARCHAR(50) NOT NULL,
            data_hora TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            ip_address VARCHAR(45),
            user_agent TEXT,
            INDEX idx_usuario_id (usuario_id),
            INDEX idx_data_hora (data_hora),
            INDEX idx_status (status)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci";
        
        $conn->query($create_table);
    }
    
    // Contar total de logs (para paginação) com filtro
    $count_sql = "SELECT COUNT(*) as total FROM logs_2fa WHERE 1=1";
    if (!empty($search) && $filter_type != 'all') {
        if ($filter_type == 'nome') {
            $count_sql .= " AND nome_usuario LIKE '%$search%'";
        } elseif ($filter_type == 'cpf') {
            // Remover formatação do CPF para busca
            $cpf_limpo = preg_replace('/[^0-9]/', '', $search);
            $count_sql .= " AND cpf LIKE '%$cpf_limpo%'";
        }
    }
    $count_result = $conn->query($count_sql);
    $total_logs = 0;
    if ($count_result && $count_result->num_rows > 0) {
        $count_row = $count_result->fetch_assoc();
        $total_logs = intval($count_row['total']);
    }
    
    // Calcular total de páginas
    $total_pages = max(1, ceil($total_logs / $limit));
    
    // Buscar logs com paginação e filtro
    $sql = "SELECT id, usuario_id, nome_usuario, cpf, tipo_2fa, status, data_hora, ip_address 
            FROM logs_2fa 
            WHERE 1=1";
    
    // Aplicar filtro de busca
    if (!empty($search) && $filter_type != 'all') {
        if ($filter_type == 'nome') {
            $sql .= " AND nome_usuario LIKE '%$search%'";
        } elseif ($filter_type == 'cpf') {
            // Remover formatação do CPF para busca
            $cpf_limpo = preg_replace('/[^0-9]/', '', $search);
            $sql .= " AND cpf LIKE '%$cpf_limpo%'";
        }
    }
    
    $sql .= " ORDER BY data_hora DESC LIMIT $limit OFFSET $offset";
    
    $result = $conn->query($sql);
    
    if (!$result) {
        throw new Exception("Erro na consulta: " . $conn->error);
    }
    
    $logs = [];
    if ($result->num_rows > 0) {
        while ($row = $result->fetch_assoc()) {
            // Formatar CPF
            $cpf = $row['cpf'];
            if (strlen($cpf) == 11) {
                $cpf = substr($cpf, 0, 3) . '.' . substr($cpf, 3, 3) . '.' . substr($cpf, 6, 3) . '-' . substr($cpf, 9, 2);
            }
            
            // Formatar data e hora
            $data_hora = 'N/A';
            if (!empty($row['data_hora']) && $row['data_hora'] != '0000-00-00 00:00:00') {
                $data_obj = new DateTime($row['data_hora']);
                $data_hora = $data_obj->format('d/m/Y H:i');
            }
            
            $logs[] = [
                'id' => $row['id'],
                'usuario_id' => $row['usuario_id'],
                'nome_usuario' => $row['nome_usuario'],
                'cpf' => $cpf,
                'tipo_2fa' => $row['tipo_2fa'],
                'status' => $row['status'],
                'data_hora' => $data_hora,
                'ip_address' => $row['ip_address'] ?? 'N/A'
            ];
        }
    }
    
    echo json_encode([
        'logs' => $logs,
        'pagination' => [
            'current_page' => $page,
            'total_pages' => $total_pages,
            'total_logs' => $total_logs,
            'logs_per_page' => $limit
        ]
    ], JSON_UNESCAPED_UNICODE);
    
} catch (Exception $e) {
    echo json_encode([
        'error' => $e->getMessage(),
        'logs' => []
    ], JSON_UNESCAPED_UNICODE);
} finally {
    if (isset($conn)) {
        $conn->close();
    }
}
?>

