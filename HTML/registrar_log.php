<?php
// Função para registrar log de 2FA
function registrarLog2FA($conn, $usuario_id, $nome_usuario, $cpf, $tipo_2fa, $status) {
    // Verificar se a tabela existe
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
    
    // Obter IP e User Agent
    $ip_address = $_SERVER['REMOTE_ADDR'] ?? 'N/A';
    $user_agent = $_SERVER['HTTP_USER_AGENT'] ?? 'N/A';
    
    // Limpar CPF (remover formatação)
    $cpf_limpo = preg_replace('/[^0-9]/', '', $cpf);
    
    // Inserir log
    $sql = "INSERT INTO logs_2fa (usuario_id, nome_usuario, cpf, tipo_2fa, status, ip_address, user_agent) 
            VALUES (?, ?, ?, ?, ?, ?, ?)";
    
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("issssss", $usuario_id, $nome_usuario, $cpf_limpo, $tipo_2fa, $status, $ip_address, $user_agent);
    $stmt->execute();
    $stmt->close();
}
?>

