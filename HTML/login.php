<?php
session_start();

// Configurações do banco
$host = "localhost";
$user = "root";
$password = "";
$database = "mydb";

// Conectar ao banco
$conn = new mysqli($host, $user, $password, $database);

if ($conn->connect_error) {
    header("Location: erro.html?titulo=" . urlencode("Erro de Conexão") . "&mensagem=" . urlencode("Não foi possível conectar ao banco de dados. Tente novamente mais tarde.") . "&codigo=DB_CONN_ERROR");
    exit();
}

// Receber dados do formulário
$email = isset($_POST['email']) ? $_POST['email'] : '';
$senha = isset($_POST['senha']) ? $_POST['senha'] : '';

// Validação: campos obrigatórios (Regra 1)
if (empty($email) || empty($senha)) {
    header("Location: erro.html?titulo=" . urlencode("Erro de Validação") . "&mensagem=" . urlencode("Os campos login e senha devem ser preenchidos.") . "&codigo=VALIDATION_ERROR");
    exit();
}

// ✅ VERIFICAÇÃO CORRETA PARA SENHAS CRIPTOGRAFADAS
$sql = "SELECT * FROM cad WHERE email = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    $usuario = $result->fetch_assoc();
    
    // ✅ VERIFICA A SENHA CRIPTOGRAFADA
    if (password_verify($senha, $usuario['senha'])) {
        // Login bem-sucedido - SALVAR DADOS TEMPORÁRIOS NA SESSÃO (ainda não está autenticado)
        $_SESSION['usuario_temp'] = $usuario['email'];
        $_SESSION['nome_temp'] = $usuario['nome_completo'];
        $_SESSION['id_temp'] = $usuario['id'];
        $_SESSION['perfil_temp'] = $usuario['perfil'];
        $_SESSION['login_temp'] = $usuario['login'];
        $_SESSION['nome_materno_temp'] = $usuario['nome_materno'];
        $_SESSION['data_nascimento_temp'] = $usuario['data_nascimento'];
        
        // Buscar CEP do banco (verificar se campo existe)
        $check_cep = "SHOW COLUMNS FROM cad LIKE 'cep'";
        $cep_result = $conn->query($check_cep);
        if ($cep_result && $cep_result->num_rows > 0) {
            $_SESSION['cep_temp'] = $usuario['cep'] ?? '';
        } else {
            // Se não houver campo CEP, tentar extrair do endereço ou deixar vazio
            $_SESSION['cep_temp'] = '';
        }
        
        $_SESSION['tentativas_2fa'] = 0; // Inicializar contador de tentativas
        
        // Redirecionar para 2FA
        header("Location: autenticacao_2fa.php");
        exit();
    } else {
        // Senha incorreta
        header("Location: erro.html?titulo=" . urlencode("Erro de Autenticação") . "&mensagem=" . urlencode("Senha incorreta. Verifique suas credenciais e tente novamente.") . "&codigo=AUTH_PASSWORD_ERROR");
        exit();
    }
} else {
    // Email não encontrado
    header("Location: erro.html?titulo=" . urlencode("Erro de Autenticação") . "&mensagem=" . urlencode("E-mail não cadastrado no sistema. Verifique se digitou corretamente ou cadastre-se.") . "&codigo=AUTH_EMAIL_ERROR");
    exit();
}

$stmt->close();
$conn->close();
?>