<?php
session_start();
include 'conexao.php';
include 'registrar_log.php';

// Verificar se veio do login
if (!isset($_SESSION['usuario_temp'])) {
    header("Location: erro.html?titulo=" . urlencode("Erro de Autenticação") . "&mensagem=" . urlencode("Sessão inválida. Por favor, faça login novamente.") . "&codigo=2FA_SESSION_ERROR");
    exit();
}

// Gerar pergunta aleatória se ainda não foi gerada
if (!isset($_SESSION['pergunta_2fa'])) {
    $perguntas = ['mae', 'nascimento'];
    
    // Só incluir CEP se estiver disponível
    if (!empty($_SESSION['cep_temp'])) {
        $perguntas[] = 'cep';
    }
    
    $_SESSION['pergunta_2fa'] = $perguntas[array_rand($perguntas)];
}

$pergunta_atual = $_SESSION['pergunta_2fa'];
$perguntas_texto = [
    'mae' => 'Qual o nome da sua mãe?',
    'nascimento' => 'Qual a data do seu nascimento?',
    'cep' => 'Qual o CEP do seu endereço?'
];

// Processar resposta se foi enviada
if ($_SERVER["REQUEST_METHOD"] == "POST" && isset($_POST['resposta'])) {
    $resposta = trim($_POST['resposta']);
    
    // Inicializar contador de tentativas se não existir
    if (!isset($_SESSION['tentativas_2fa'])) {
        $_SESSION['tentativas_2fa'] = 0;
    }
    
    // Validar resposta
    $resposta_correta = false;
    
    switch ($pergunta_atual) {
        case 'mae':
            $resposta_correta = (strtolower(trim($resposta)) === strtolower(trim($_SESSION['nome_materno_temp'])));
            break;
        case 'nascimento':
            // Comparar datas (formato YYYY-MM-DD)
            // Aceitar vários formatos: DD/MM/YYYY, YYYY-MM-DD, DD-MM-YYYY
            $data_resposta = trim($resposta);
            $data_correta = $_SESSION['data_nascimento_temp'];
            
            // Tentar converter para formato do banco (YYYY-MM-DD)
            if (preg_match('/^(\d{2})\/(\d{2})\/(\d{4})$/', $data_resposta, $matches)) {
                // Formato DD/MM/YYYY
                $data_resposta = $matches[3] . '-' . $matches[2] . '-' . $matches[1];
            } elseif (preg_match('/^(\d{2})-(\d{2})-(\d{4})$/', $data_resposta, $matches)) {
                // Formato DD-MM-YYYY
                $data_resposta = $matches[3] . '-' . $matches[2] . '-' . $matches[1];
            } elseif (preg_match('/^(\d{4})-(\d{2})-(\d{2})$/', $data_resposta)) {
                // Já está no formato YYYY-MM-DD
                // Não precisa converter
            } else {
                // Tentar conversão automática
                $timestamp = strtotime(str_replace('/', '-', $data_resposta));
                if ($timestamp !== false) {
                    $data_resposta = date('Y-m-d', $timestamp);
                }
            }
            
            $resposta_correta = ($data_resposta === $data_correta);
            break;
        case 'cep':
            // Remover formatação do CEP para comparação
            $cep_resposta = preg_replace('/[^0-9]/', '', $resposta);
            $cep_correto = preg_replace('/[^0-9]/', '', $_SESSION['cep_temp'] ?? '');
            // Se não houver CEP salvo, não permitir essa pergunta
            if (empty($cep_correto)) {
                // Redirecionar para erro se CEP não estiver cadastrado
                header("Location: erro.html?titulo=" . urlencode("Erro de Configuração") . "&mensagem=" . urlencode("CEP não cadastrado no sistema. Por favor, faça login novamente para receber outra pergunta de segurança.") . "&codigo=2FA_CEP_MISSING");
                exit();
            } else {
                $resposta_correta = ($cep_resposta === $cep_correto);
            }
            break;
    }
    
    if ($resposta_correta) {
        // Resposta correta - autenticar usuário
        $_SESSION['usuario'] = $_SESSION['usuario_temp'];
        $_SESSION['nome'] = $_SESSION['nome_temp'];
        $_SESSION['id'] = $_SESSION['id_temp'];
        $_SESSION['perfil'] = $_SESSION['perfil_temp'];
        $_SESSION['login'] = $_SESSION['login_temp'];
        
        // Registrar log de sucesso
        $cpf_usuario = '';
        $sql_cpf = "SELECT cpf FROM cad WHERE id = ?";
        $stmt_cpf = $conn->prepare($sql_cpf);
        $stmt_cpf->bind_param("i", $_SESSION['id_temp']);
        $stmt_cpf->execute();
        $result_cpf = $stmt_cpf->get_result();
        if ($result_cpf->num_rows > 0) {
            $row_cpf = $result_cpf->fetch_assoc();
            $cpf_usuario = $row_cpf['cpf'];
        }
        $stmt_cpf->close();
        
        registrarLog2FA($conn, $_SESSION['id_temp'], $_SESSION['nome_temp'], $cpf_usuario, ucfirst($pergunta_atual), 'Sucesso');
        
        // Limpar dados temporários
        unset($_SESSION['usuario_temp']);
        unset($_SESSION['nome_temp']);
        unset($_SESSION['id_temp']);
        unset($_SESSION['perfil_temp']);
        unset($_SESSION['login_temp']);
        unset($_SESSION['nome_materno_temp']);
        unset($_SESSION['data_nascimento_temp']);
        unset($_SESSION['cep_temp']);
        unset($_SESSION['pergunta_2fa']);
        unset($_SESSION['tentativas_2fa']);
        
        // Redirecionar baseado no perfil
        if ($_SESSION['perfil'] === 'master') {
            header("Location: admin.html");
        } else {
            header("Location: ../index.html");
        }
        exit();
    } else {
        // Resposta incorreta
        $_SESSION['tentativas_2fa']++;
        
        if ($_SESSION['tentativas_2fa'] >= 3) {
            // 3 tentativas sem sucesso - registrar log de falha
            $cpf_usuario = '';
            $sql_cpf = "SELECT cpf FROM cad WHERE id = ?";
            $stmt_cpf = $conn->prepare($sql_cpf);
            $stmt_cpf->bind_param("i", $_SESSION['id_temp']);
            $stmt_cpf->execute();
            $result_cpf = $stmt_cpf->get_result();
            if ($result_cpf->num_rows > 0) {
                $row_cpf = $result_cpf->fetch_assoc();
                $cpf_usuario = $row_cpf['cpf'];
            }
            $stmt_cpf->close();
            
            registrarLog2FA($conn, $_SESSION['id_temp'], $_SESSION['nome_temp'], $cpf_usuario, ucfirst($pergunta_atual), 'Falha - 3 tentativas');
            
            session_destroy();
            header("Location: erro.html?titulo=" . urlencode("Erro de Autenticação") . "&mensagem=" . urlencode("3 tentativas sem sucesso! Favor realizar Login novamente.") . "&codigo=2FA_MAX_ATTEMPTS");
            exit();
        } else {
            // Registrar log de tentativa falha
            $cpf_usuario = '';
            $sql_cpf = "SELECT cpf FROM cad WHERE id = ?";
            $stmt_cpf = $conn->prepare($sql_cpf);
            $stmt_cpf->bind_param("i", $_SESSION['id_temp']);
            $stmt_cpf->execute();
            $result_cpf = $stmt_cpf->get_result();
            if ($result_cpf->num_rows > 0) {
                $row_cpf = $result_cpf->fetch_assoc();
                $cpf_usuario = $row_cpf['cpf'];
            }
            $stmt_cpf->close();
            
            registrarLog2FA($conn, $_SESSION['id_temp'], $_SESSION['nome_temp'], $cpf_usuario, ucfirst($pergunta_atual), 'Falha');
        }
        
        $erro = "Resposta incorreta. Tentativas restantes: " . (3 - $_SESSION['tentativas_2fa']);
    }
}
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Autenticação de 2 Fatores - UniFlix</title>
    <link rel="stylesheet" href="../CSS/cadastro-styles.css">
    <link rel="stylesheet" href="../CSS/catalogo-styles.css">
    <link rel="stylesheet" href="../CSS/autenticacao-2fa-styles.css">
    <link rel="stylesheet" href="../CSS/notifications.css">
    <link rel="stylesheet" href="../CSS/accessibility.css">
    <style>
        .erro {
            color: #ff4444;
            font-size: 12px;
            margin-top: 5px;
            padding: 5px;
            background: rgba(255, 68, 68, 0.1);
            border-radius: 4px;
            border-left: 3px solid #ff4444;
        }
    </style>
</head>
<body>
    <header class="header">
        <div class="header-container">
            <div class="logo-container">
                <div class="logo">UniFlix</div>
                <a class="nav-btn btn-inicio" href="../index.html">Início</a>
            </div>
            <nav class="nav" id="nav">
                <a class="nav-btn btn-filmes" href="catalogo.html">Filmes</a>
                <a class="nav-btn" href="admin.html" id="btn-admin-nav" style="display: none;">Admin</a>
                <input type="text" class="search-input" placeholder="Buscar filmes, séries..." id="searchInput">
                <a class="nav-btn notification-icon">🔔</a>
                <a class="nav-btn">Filmes</a>
                <a class="nav-btn btn-perfil active" href="configuracoes.html" style="display: none;">Perfil</a>
                <div class="auth-buttons">
                    <a href="login.html" class="nav-btn btn-login-header">Entrar</a>
                    <a href="cadastro.html" class="nav-btn btn-cadastro-header">Cadastrar</a>
                </div>
            </nav>
            <button class="hamburger" id="hamburger">
                <span></span>
                <span></span>
                <span></span>
            </button>
        </div>
    </header>

    <main class="main-content">
        <section class="hero-section">
            <h1>Verificação de Segurança</h1>
            <p>Por favor, complete a autenticação de 2 fatores para acessar sua conta.</p>
        </section>

        <section class="cadastro-container">
            <div class="form-section">
                <h2>Autenticação de 2 Fatores</h2>
                <p class="form-subtitle">Responda a pergunta de segurança abaixo.</p>

                <form class="form-2fa" action="autenticacao_2fa.php" method="POST">
                    <div class="form-group">
                        <label for="pergunta">Pergunta de Segurança</label>
                        <input type="text" id="pergunta" value="<?php echo htmlspecialchars($perguntas_texto[$pergunta_atual]); ?>" readonly style="background-color: #2a2a2a; color: #fff; cursor: not-allowed;">
                        <input type="hidden" name="tipo_pergunta" value="<?php echo $pergunta_atual; ?>">
                    </div>

                    <div class="form-group">
                        <label for="resposta">Sua Resposta</label>
                        <input type="text" id="resposta" name="resposta" placeholder="Insira sua resposta" required>
                        <?php if (isset($erro)): ?>
                            <div class="erro"><?php echo htmlspecialchars($erro); ?></div>
                        <?php endif; ?>
                    </div>

                    <button type="submit" class="btn-2fa">Enviar</button>
                </form>
            </div>
        </section>
    </main>

    <footer class="footer">
        <div class="footer-content">
            <div class="footer-section">
                <h4>UniFlix</h4>
                <p>A melhor plataforma de streaming com o melhor catálogo completo e atualizações permanentes.</p>
            </div>
            <div class="footer-section">
                <h4>Navegação</h4>
                <ul>
                    <li><a href="../index.html">Início</a></li>
                    <li><a href="catalogo.html">Catálogo</a></li>
                    <li><a href="planos.html">Planos</a></li>
                    <li><a href="cadastro.html">Cadastro</a></li>
                </ul>
            </div>
            <div class="footer-section">
                <h4>Suporte</h4>
                <ul>
                    <li><a href="#">Central de Ajuda</a></li>
                    <li><a href="#">Contato</a></li>
                    <li><a href="#">Termos de Uso</a></li>
                    <li><a href="#">Política de Privacidade</a></li>
                </ul>
            </div>
        </div>
        <div class="footer-bottom">
            <p>© 2025 UniFlix. Todos os direitos reservados.</p>
        </div>
    </footer>
    <script src="../JS/notifications.js"></script>
    <script src="../JS/hamburguer.js"></script>
    <script src="../JS/catalogo.js"></script>
    <script src="../JS/auth.js"></script>
    <script>
        // Mostrar mensagem de erro se houver 3 tentativas
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get('erro') === '3tentativas') {
            if (typeof showError === 'function') {
                showError('3 tentativas sem sucesso! Favor realizar Login novamente.');
            } else {
                alert('3 tentativas sem sucesso! Favor realizar Login novamente.');
            }
        }
    </script>
    <script src="../JS/accessibility.js"></script>
</body>
</html>

