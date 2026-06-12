<?php
session_start();

// Verificar se o usuário está logado e é admin ou master
if (!isset($_SESSION['usuario']) || ($_SESSION['perfil'] != 'admin' && $_SESSION['perfil'] != 'master')) {
    die('Acesso negado');
}

include 'conexao.php';

// Verificar se a conexão foi estabelecida
if (!isset($conn) || $conn->connect_error) {
    die('Erro de conexão com o banco de dados');
}

// Buscar todos os usuários
$sql = "SELECT id, nome_completo, cpf, email, perfil, data_nascimento, telefone, endereco, login";
$check_field = "SHOW COLUMNS FROM cad LIKE 'data_cadastro'";
$field_result = $conn->query($check_field);
$field_exists = ($field_result && $field_result->num_rows > 0);

if ($field_exists) {
    $sql .= ", data_cadastro";
}

$sql .= " FROM cad ORDER BY id DESC";

$result = $conn->query($sql);

if (!$result) {
    die('Erro na consulta: ' . $conn->error);
}

// Criar conteúdo HTML estilizado para impressão/PDF
?>
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Lista de Usuários - UniFlix</title>
    <style>
        @media print {
            @page {
                size: A4 landscape;
                margin: 1cm;
            }
            body {
                margin: 0;
                padding: 0;
            }
        }
        body {
            font-family: Arial, sans-serif;
            font-size: 10px;
            margin: 20px;
            padding: 0;
            background: white;
            color: black;
        }
        h1 {
            color: #00ff00;
            text-align: center;
            margin-bottom: 10px;
            font-size: 20px;
            border-bottom: 2px solid #00ff00;
            padding-bottom: 10px;
        }
        .header-info {
            text-align: center;
            margin-bottom: 15px;
            color: #666;
            font-size: 9px;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
            font-size: 8px;
        }
        th {
            background-color: #1a1a1a;
            color: #00ff00;
            padding: 8px 4px;
            text-align: left;
            border: 1px solid #333;
            font-weight: bold;
        }
        td {
            padding: 6px 4px;
            border: 1px solid #ddd;
        }
        tr:nth-child(even) {
            background-color: #f9f9f9;
        }
        tr:nth-child(odd) {
            background-color: #ffffff;
        }
        .no-print {
            display: none;
        }
        @media screen {
            .print-button {
                display: block;
                text-align: center;
                margin: 20px;
            }
            .print-button button {
                background-color: #dc3545;
                color: white;
                padding: 12px 24px;
                border: none;
                border-radius: 4px;
                font-size: 16px;
                font-weight: bold;
                cursor: pointer;
            }
            .print-button button:hover {
                background-color: #c82333;
            }
        }
        @media print {
            .print-button {
                display: none;
            }
        }
    </style>
</head>
<body>
    <div class="print-button">
        <button onclick="window.print()">🖨️ Imprimir / Salvar como PDF</button>
    </div>
    
    <h1>Lista de Usuários - UniFlix</h1>
    <div class="header-info">
        <p><strong>Gerado em:</strong> <?php echo date('d/m/Y H:i:s'); ?></p>
        <p><strong>Total de usuários:</strong> <?php echo $result->num_rows; ?></p>
    </div>
    
    <table>
        <thead>
            <tr>
                <th>ID</th>
                <th>Nome Completo</th>
                <th>CPF</th>
                <th>Email</th>
                <th>Perfil</th>
                <th>Telefone</th>
                <th>Data de Cadastro</th>
            </tr>
        </thead>
        <tbody>
            <?php
            while ($row = $result->fetch_assoc()) {
                // Formatar CPF
                $cpf = $row['cpf'];
                if (strlen($cpf) == 11) {
                    $cpf = substr($cpf, 0, 3) . '.' . substr($cpf, 3, 3) . '.' . substr($cpf, 6, 3) . '-' . substr($cpf, 9, 2);
                }
                
                // Formatar data de cadastro
                $data_cadastro = 'N/A';
                if ($field_exists && isset($row['data_cadastro']) && !empty($row['data_cadastro']) && $row['data_cadastro'] != '0000-00-00 00:00:00') {
                    $data_obj = new DateTime($row['data_cadastro']);
                    $data_cadastro = $data_obj->format('d/m/Y H:i');
                }
                
                echo '<tr>';
                echo '<td>' . htmlspecialchars($row['id']) . '</td>';
                echo '<td>' . htmlspecialchars($row['nome_completo']) . '</td>';
                echo '<td>' . htmlspecialchars($cpf) . '</td>';
                echo '<td>' . htmlspecialchars($row['email']) . '</td>';
                echo '<td>' . htmlspecialchars(ucfirst($row['perfil'] ?? 'Comum')) . '</td>';
                echo '<td>' . htmlspecialchars($row['telefone'] ?? 'N/A') . '</td>';
                echo '<td>' . htmlspecialchars($data_cadastro) . '</td>';
                echo '</tr>';
            }
            ?>
        </tbody>
    </table>
    
    <script>
        // Auto-abrir diálogo de impressão ao carregar (opcional)
        // window.onload = function() {
        //     window.print();
        // }
    </script>
</body>
</html>
<?php
$conn->close();
?>

