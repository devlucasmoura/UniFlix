<?php
// cadastro_sucesso.php - MANTIDO
session_start();
if (!isset($_SESSION['cadastro_sucesso'])) {
    header("Location: cadastro.html");
    exit();
}

$usuario_nome = $_SESSION['usuario_nome'];
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cadastro Realizado - UniFlix</title>
    <link rel="stylesheet" href="https://stackpath.bootstrapcdn.com/bootstrap/4.1.3/css/bootstrap.min.css">
    <link rel="stylesheet" href="../CSS/cadastro-styles.css">
    <style>
        /* Centralizar o conteúdo vertical e horizontalmente */
        .main-content {
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: calc(100vh - 200px); /* Altura da tela menos header e footer */
        }
        
        .cadastro-container {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 100%;
            margin: 0;
        }
        
        /* Estilos do container principal (o quadrado todo) */
        .form-section {
            background-color: #1a1a1a;
            border: 2px solid #333;
            border-radius: 12px;
            padding: 40px;
            max-width: 600px;
            width: 100%;
            margin: 0 auto;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
        }
        
        .success-container {
            text-align: center;
            padding: 50px 20px;
        }
        .success-icon {
            font-size: 80px;
            margin-bottom: 20px;
        }
        .success-actions {
            margin-top: 30px;
            display: flex;
            gap: 15px;
            justify-content: center;
            flex-wrap: wrap;
        }
        
        .success-actions .btn-cadastro {
            padding: 14px 35px;
            border-radius: 8px;
            text-decoration: none;
            font-weight: bold;
            font-size: 16px;
            transition: all 0.3s ease;
            display: inline-block;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
            position: relative;
            overflow: hidden;
        }
        
        .success-actions .btn-cadastro::before {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            width: 0;
            height: 0;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.2);
            transform: translate(-50%, -50%);
            transition: width 0.6s, height 0.6s;
        }
        
        .success-actions .btn-cadastro:hover::before {
            width: 300px;
            height: 300px;
        }
        
        .success-actions .btn-cadastro:first-child {
            background: linear-gradient(135deg, #00ff00 0%, #00cc00 100%);
            color: #000;
            border: 2px solid #00ff00;
        }
        
        .success-actions .btn-cadastro:first-child:hover {
            background: linear-gradient(135deg, #00cc00 0%, #00aa00 100%);
            transform: translateY(-3px);
            box-shadow: 0 6px 20px rgba(0, 255, 0, 0.4);
            border-color: #00cc00;
        }
        
        .success-actions .btn-cadastro.btn-secondary {
            background: linear-gradient(135deg, #333 0%, #222 100%);
            color: #fff;
            border: 2px solid #555;
            margin-left: 0;
        }
        
        .success-actions .btn-cadastro.btn-secondary:hover {
            background: linear-gradient(135deg, #444 0%, #333 100%);
            transform: translateY(-3px);
            box-shadow: 0 6px 20px rgba(255, 255, 255, 0.2);
            border-color: #666;
        }
        
        .success-actions .btn-cadastro span {
            position: relative;
            z-index: 1;
        }
        
        @media (max-width: 768px) {
            .success-actions {
                flex-direction: column;
            }
            
            .success-actions .btn-cadastro {
                width: 100%;
            }
        }
    </style>
</head>
<body>
    <header class="header">
        <div class="header-container">
            <div class="logo"><a href="../index.html">UniFlix</a></div>
        </div>
    </header>

    <main class="main-content">
        <section class="cadastro-container">
            <div class="form-section">
                <div class="success-container">
                    <div class="success-icon">🎉</div>
                    <h2>Parabéns, <?php echo htmlspecialchars($usuario_nome); ?>!</h2>
                    <p>Seu cadastro na UniFlix foi realizado com sucesso.</p>
                    <p>Em instantes você receberá um e-mail de confirmação.</p>
                    
                    <div class="success-actions">
                        <a href="login.html" class="btn-cadastro"><span>Fazer Login</span></a>
                        <a href="../index.html" class="btn-cadastro btn-secondary"><span>Ir para Início</span></a>
                    </div>
                </div>
            </div>
        </section>
    </main>

    <footer class="footer">
        <!-- Footer mantido -->
    </footer>
</body>
</html>
<?php
unset($_SESSION['cadastro_sucesso']);
unset($_SESSION['usuario_nome']);
?>