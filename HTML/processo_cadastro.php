<?php
session_start();
include 'conexao.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    
    // Coletar dados do formulário
    $nome_completo = sanitize($_POST['nome']);
    $cpf = sanitize($_POST['cpf']);
    $data_nascimento = sanitize($_POST['nascimento']);
    $nome_materno = sanitize($_POST['mae']);
    $sexo = sanitize($_POST['sexo']);
    $telefone = sanitize($_POST['telefone']);
    $cep = sanitize($_POST['cep'] ?? '');
    $endereco = sanitize($_POST['endereco']);
    $login = sanitize($_POST['login']);
    $email = sanitize($_POST['email']);
    $senha = $_POST['senha'];
    $confirmaSenha = $_POST['confirmaSenha'];
    $termos = isset($_POST['termos']) ? 1 : 0;

    // Validações
    $erros = [];

    if ($senha !== $confirmaSenha) {
        $erros[] = "As senhas não coincidem!";
    }

    // Validação da senha: 8 caracteres alfabéticos (Regra 7)
    if (strlen($senha) !== 8) {
        $erros[] = "A senha deve ter exatamente 8 caracteres";
    }
    if (!preg_match('/^[A-Za-zÀ-ú]+$/', $senha)) {
        $erros[] = "A senha deve conter apenas letras (8 caracteres alfabéticos)";
    }

    if (!$termos) {
        $erros[] = "Você deve aceitar os termos de uso!";
    }

    // Verificar se email já existe
    $sql_verifica_email = "SELECT id FROM cad WHERE email = '$email'";
    $result_email = $conn->query($sql_verifica_email);
    if ($result_email->num_rows > 0) {
        $erros[] = "Este e-mail já está cadastrado!";
    }

    // Se não há erros, prosseguir com o cadastro
    if (empty($erros)) {
        // ✅ Criptografar senha (IMPORTANTE!)
        $senha_hash = password_hash($senha, PASSWORD_DEFAULT);
        
        // Verificar se os campos data_cadastro e cep existem
        $check_field = "SHOW COLUMNS FROM cad LIKE 'data_cadastro'";
        $field_exists = $conn->query($check_field)->num_rows > 0;
        
        $check_cep = "SHOW COLUMNS FROM cad LIKE 'cep'";
        $cep_exists = $conn->query($check_cep)->num_rows > 0;
        
        // Se o campo CEP não existir, criar
        if (!$cep_exists && !empty($cep)) {
            $alter_cep = "ALTER TABLE cad ADD COLUMN cep VARCHAR(10) DEFAULT NULL";
            $conn->query($alter_cep);
            $cep_exists = true;
        }
        
        // INSERT no banco (incluir data_cadastro e cep se os campos existirem)
        $campos = "nome_completo, cpf, data_nascimento, nome_materno, sexo, telefone, endereco, login, email, senha, perfil";
        $valores = "'$nome_completo', '$cpf', '$data_nascimento', '$nome_materno', '$sexo', '$telefone', '$endereco', '$login', '$email', '$senha_hash', 'comum'";
        
        if ($field_exists) {
            $campos .= ", data_cadastro";
            // Usar NOW() explicitamente para garantir que a hora seja salva
            $valores .= ", NOW()";
        } else {
            // Se o campo não existe, criar automaticamente
            // Usar DATETIME ao invés de TIMESTAMP para evitar atualizações automáticas
            $alter_sql = "ALTER TABLE cad ADD COLUMN data_cadastro DATETIME DEFAULT CURRENT_TIMESTAMP";
            if ($conn->query($alter_sql) === TRUE) {
                $field_exists = true;
                $campos .= ", data_cadastro";
                $valores .= ", NOW()";
            }
        }
        
        if ($cep_exists && !empty($cep)) {
            $campos .= ", cep";
            $valores .= ", '$cep'";
        }
        
        $sql = "INSERT INTO cad ($campos) VALUES ($valores)";

        if ($conn->query($sql) === TRUE) {
            // ✅ Redirecionar para página de sucesso
            $_SESSION['cadastro_sucesso'] = true;
            $_SESSION['usuario_nome'] = $nome_completo;
            header("Location: cadastro_sucesso.php");
            exit();
        } else {
            echo "❌ ERRO: " . $conn->error;
        }
    } else {
        // Mostrar erros
        foreach ($erros as $erro) {
            echo "❌ " . $erro . "<br>";
        }
        echo "<br><a href='cadastro.html'>Voltar e corrigir</a>";
    }
}

$conn->close();
?>