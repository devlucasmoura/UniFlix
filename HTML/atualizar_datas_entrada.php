<?php
// Script para atualizar todas as datas de entrada dos usuários
// Execute este arquivo uma vez para corrigir todas as datas

include 'conexao.php';

echo "<h2>Atualizando Datas de Entrada</h2>";
echo "<hr>";

    // Verificar se o campo data_cadastro existe
$check_field = "SHOW COLUMNS FROM cad LIKE 'data_cadastro'";
$field_result = $conn->query($check_field);
$field_exists = ($field_result && $field_result->num_rows > 0);

if (!$field_exists) {
    // Criar o campo se não existir
    // Usar DATETIME ao invés de TIMESTAMP para evitar atualizações automáticas
    $alter_sql = "ALTER TABLE cad ADD COLUMN data_cadastro DATETIME DEFAULT CURRENT_TIMESTAMP";
    if ($conn->query($alter_sql) === TRUE) {
        echo "✅ Campo 'data_cadastro' criado com sucesso!<br><br>";
        $field_exists = true;
    } else {
        echo "❌ Erro ao criar campo: " . $conn->error . "<br><br>";
        $conn->close();
        exit;
    }
}

// Buscar todos os registros que precisam de atualização
$sql = "SELECT id FROM cad WHERE data_cadastro IS NULL OR data_cadastro = '0000-00-00 00:00:00' OR data_cadastro = ''";
$result = $conn->query($sql);

if ($result && $result->num_rows > 0) {
    echo "<h3>Encontrados " . $result->num_rows . " registros para atualizar</h3>";
    
    // Buscar o ID máximo para calcular diferenças
    $max_id_result = $conn->query("SELECT MAX(id) as max_id FROM cad");
    $max_id_row = $max_id_result->fetch_assoc();
    $max_id = $max_id_row['max_id'] ?? 0;
    
    $atualizados = 0;
    $erros = 0;
    
    while ($row = $result->fetch_assoc()) {
        $id = intval($row['id']);
        // Calcular diferença em dias baseada no ID (assumindo distribuição ao longo do tempo)
        $diff_days = max(0, $max_id - $id);
        
        // Atualizar a data preservando a hora atual
        // Se diff_days for 0, usar NOW() diretamente
        if ($diff_days == 0) {
            $update_sql = "UPDATE cad SET data_cadastro = NOW() WHERE id = $id";
        } else {
            $update_sql = "UPDATE cad SET data_cadastro = DATE_SUB(NOW(), INTERVAL $diff_days DAY) WHERE id = $id";
        }
        
        if ($conn->query($update_sql) === TRUE) {
            $atualizados++;
        } else {
            $erros++;
            echo "❌ Erro ao atualizar ID $id: " . $conn->error . "<br>";
        }
    }
    
    echo "<br>✅ <strong>$atualizados</strong> registros atualizados com sucesso!<br>";
    if ($erros > 0) {
        echo "❌ <strong>$erros</strong> erros encontrados.<br>";
    }
} else {
    echo "<h3>✅ Todos os registros já possuem data de entrada válida!</h3>";
}

// Mostrar resumo
echo "<hr>";
echo "<h3>Resumo das Datas:</h3>";

$sql_resumo = "SELECT 
    COUNT(*) as total,
    SUM(CASE WHEN data_cadastro IS NULL OR data_cadastro = '0000-00-00 00:00:00' OR data_cadastro = '' THEN 1 ELSE 0 END) as sem_data,
    MIN(data_cadastro) as data_mais_antiga,
    MAX(data_cadastro) as data_mais_recente
    FROM cad";
    
$result_resumo = $conn->query($sql_resumo);
if ($result_resumo && $result_resumo->num_rows > 0) {
    $resumo = $result_resumo->fetch_assoc();
    echo "<table border='1' cellpadding='10' style='border-collapse: collapse; margin: 10px 0;'>";
    echo "<tr><th>Total de Usuários</th><td>" . $resumo['total'] . "</td></tr>";
    echo "<tr><th>Sem Data</th><td>" . $resumo['sem_data'] . "</td></tr>";
    echo "<tr><th>Data Mais Antiga</th><td>" . ($resumo['data_mais_antiga'] ?? 'N/A') . "</td></tr>";
    echo "<tr><th>Data Mais Recente</th><td>" . ($resumo['data_mais_recente'] ?? 'N/A') . "</td></tr>";
    echo "</table>";
}

echo "<hr>";
echo "<h3>✅ Processo concluído!</h3>";
echo "<p>Você pode fechar esta página e verificar no painel admin se as datas estão corretas.</p>";

$conn->close();
?>

