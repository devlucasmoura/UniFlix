<?php
// Iniciar buffer de output para evitar problemas
if (!ob_get_level()) {
    ob_start();
}

session_start();

// Verificar se o arquivo de conexão existe
if (!file_exists('conexao.php')) {
    ob_clean();
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode([
        'error' => 'Arquivo de conexão não encontrado',
        'usuarios' => []
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

include 'conexao.php';

// Verificar se a conexão foi estabelecida
if (!isset($conn) || $conn->connect_error) {
    ob_clean();
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode([
        'error' => 'Erro de conexão com o banco de dados: ' . (isset($conn) ? $conn->connect_error : 'Conexão não estabelecida'),
        'usuarios' => []
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

// Limpar qualquer output anterior
ob_clean();

// Definir headers antes de qualquer output
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-cache, must-revalidate');

// Verificar se o usuário está logado e é admin (opcional - você pode implementar verificação de perfil)
// if (!isset($_SESSION['usuario']) || $_SESSION['perfil'] != 'admin') {
//     echo json_encode(['error' => 'Acesso negado']);
//     exit;
// }

try {
    $search = isset($_GET['search']) ? sanitize($_GET['search']) : '';
    
    // Verificar se o campo data_cadastro existe e criar se não existir
    $check_field = "SHOW COLUMNS FROM cad LIKE 'data_cadastro'";
    $field_result = $conn->query($check_field);
    $field_exists = ($field_result && $field_result->num_rows > 0);
    
    // Se o campo não existir, tentar criar automaticamente
        if (!$field_exists) {
        // Usar DATETIME ao invés de TIMESTAMP para evitar atualizações automáticas indesejadas
        $alter_sql = "ALTER TABLE cad ADD COLUMN data_cadastro DATETIME DEFAULT CURRENT_TIMESTAMP";
        if ($conn->query($alter_sql) === TRUE) {
            $field_exists = true;
            // Buscar o ID máximo para calcular diferenças
            $max_id_result = $conn->query("SELECT MAX(id) as max_id FROM cad");
            $max_id_row = $max_id_result->fetch_assoc();
            $max_id = $max_id_row['max_id'] ?? 0;
            
            // Atualizar registros existentes com timestamps únicos baseados no ID
            $update_result = $conn->query("SELECT id FROM cad WHERE data_cadastro IS NULL OR data_cadastro = '0000-00-00 00:00:00' OR data_cadastro = ''");
            while ($update_row = $update_result->fetch_assoc()) {
                // Calcular diferença em dias baseada no ID (assumindo 1 dia por ID para distribuição)
                $diff_days = max(0, $max_id - $update_row['id']);
                // Usar uma data base mais antiga e distribuir os registros, preservando a hora atual
                // Se diff_days for 0, usar NOW() diretamente para manter a hora atual
                if ($diff_days == 0) {
                    $update_sql = "UPDATE cad SET data_cadastro = NOW() WHERE id = " . intval($update_row['id']);
                } else {
                    $update_sql = "UPDATE cad SET data_cadastro = DATE_SUB(NOW(), INTERVAL $diff_days DAY) WHERE id = " . intval($update_row['id']);
                }
                $conn->query($update_sql);
            }
        }
    } else {
        // Se o campo existe, garantir que todos os registros tenham data válida
        // Atualizar apenas uma vez por execução para evitar recálculos desnecessários
        $update_result = $conn->query("SELECT id FROM cad WHERE data_cadastro IS NULL OR data_cadastro = '0000-00-00 00:00:00' OR data_cadastro = '' LIMIT 10");
        if ($update_result && $update_result->num_rows > 0) {
            // Buscar o ID máximo para calcular diferenças
            $max_id_result = $conn->query("SELECT MAX(id) as max_id FROM cad");
            $max_id_row = $max_id_result->fetch_assoc();
            $max_id = $max_id_row['max_id'] ?? 0;
            
            while ($update_row = $update_result->fetch_assoc()) {
                // Calcular diferença em dias baseada no ID (assumindo 1 dia por ID para distribuição)
                $diff_days = max(0, $max_id - $update_row['id']);
                // Usar uma data base mais antiga e distribuir os registros, preservando a hora atual
                // Se diff_days for 0, usar NOW() diretamente para manter a hora atual
                if ($diff_days == 0) {
                    $update_sql = "UPDATE cad SET data_cadastro = NOW() WHERE id = " . intval($update_row['id']);
                } else {
                    $update_sql = "UPDATE cad SET data_cadastro = DATE_SUB(NOW(), INTERVAL $diff_days DAY) WHERE id = " . intval($update_row['id']);
                }
                $conn->query($update_sql);
            }
        }
    }
    
    // Buscar campos básicos (incluir data_cadastro se existir)
    if ($field_exists) {
        $sql = "SELECT id, nome_completo, cpf, email, perfil, data_nascimento, data_cadastro
                FROM cad 
                WHERE 1=1";
    } else {
        $sql = "SELECT id, nome_completo, cpf, email, perfil, data_nascimento
                FROM cad 
                WHERE 1=1";
    }
    
    if (!empty($search)) {
        $sql .= " AND (nome_completo LIKE '%$search%' OR cpf LIKE '%$search%' OR email LIKE '%$search%')";
    }
    
    $sql .= " ORDER BY id DESC";
    
    $result = $conn->query($sql);
    
    if (!$result) {
        throw new Exception("Erro na consulta: " . $conn->error);
    }
    
    $usuarios = [];
    if ($result->num_rows > 0) {
        while ($row = $result->fetch_assoc()) {
            // Formatar CPF
            $cpf = $row['cpf'];
            if (strlen($cpf) == 11) {
                $cpf = substr($cpf, 0, 3) . '.' . substr($cpf, 3, 3) . '.' . substr($cpf, 6, 3) . '-' . substr($cpf, 9, 2);
            }
            
            // Determinar plano baseado no perfil (você pode ajustar isso conforme sua lógica)
            $plano = ucfirst($row['perfil'] ?? 'Básico');
            
            // Status padrão (você pode adicionar um campo status no banco)
            $status = 'Ativo';
            
            // 2FA padrão (você pode adicionar um campo 2fa no banco)
            $tipo_2fa = 'Perguntas de Segurança';
            
            // Data de entrada sem hora (formato: dd/mm/yyyy)
            // Usar o campo data_cadastro se existir e tiver valor
            $data_entrada = 'N/A';
            if ($field_exists && isset($row['data_cadastro']) && !empty($row['data_cadastro']) && $row['data_cadastro'] != '0000-00-00 00:00:00' && $row['data_cadastro'] != '') {
                try {
                    // Usar DateTime para parsing mais confiável
                    $data_obj = new DateTime($row['data_cadastro']);
                    $data_entrada = $data_obj->format('d/m/Y');
                } catch (Exception $e) {
                    // Se falhar, tentar strtotime
                    $timestamp = strtotime($row['data_cadastro']);
                    if ($timestamp !== false && $timestamp > 0) {
                        $data_entrada = date('d/m/Y', $timestamp);
                    } else {
                        // Se tudo falhar, tentar parse manual
                        $parts = explode(' ', $row['data_cadastro']);
                        if (count($parts) >= 1) {
                            $date_part = explode('-', $parts[0]);
                            if (count($date_part) == 3) {
                                $data_entrada = sprintf('%02d/%02d/%04d', 
                                    $date_part[2], $date_part[1], $date_part[0]);
                            }
                        }
                    }
                }
            }
            
            $usuarios[] = [
                'id' => $row['id'],
                'nome' => $row['nome_completo'],
                'cpf' => $cpf,
                'email' => $row['email'],
                'plano' => $plano,
                'tipo_2fa' => $tipo_2fa,
                'status' => $status,
                'data_entrada' => $data_entrada
            ];
        }
    }
    
    echo json_encode(['usuarios' => $usuarios], JSON_UNESCAPED_UNICODE);
    
} catch (Exception $e) {
    // Limpar qualquer output anterior antes de enviar erro
    ob_clean();
    echo json_encode([
        'error' => $e->getMessage(),
        'usuarios' => []
    ], JSON_UNESCAPED_UNICODE);
} catch (Error $e) {
    // Capturar erros fatais também
    ob_clean();
    echo json_encode([
        'error' => 'Erro fatal: ' . $e->getMessage(),
        'usuarios' => []
    ], JSON_UNESCAPED_UNICODE);
} finally {
    if (isset($conn)) {
        $conn->close();
    }
}
?>

