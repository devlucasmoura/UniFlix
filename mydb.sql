-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Tempo de geração: 22/11/2025 às 18:44
-- Versão do servidor: 10.4.32-MariaDB
-- Versão do PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Banco de dados: `mydb`
--

-- --------------------------------------------------------

--
-- Estrutura para tabela `cad`
--

CREATE TABLE `cad` (
  `id` int(11) NOT NULL,
  `nome_completo` varchar(80) DEFAULT NULL,
  `cpf` varchar(15) DEFAULT NULL,
  `sexo` varchar(10) DEFAULT NULL,
  `nome_materno` varchar(80) DEFAULT NULL,
  `endereco` varchar(150) DEFAULT NULL,
  `telefone` varchar(20) DEFAULT NULL,
  `login` varchar(6) NOT NULL,
  `perfil` enum('comum','master') DEFAULT NULL,
  `cep` varchar(9) DEFAULT NULL,
  `senha` varchar(256) DEFAULT NULL,
  `data_nascimento` date DEFAULT NULL,
  `email` varchar(145) DEFAULT NULL,
  `data_cadastro` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_general_ci;

--
-- Despejando dados para a tabela `cad`
--

INSERT INTO `cad` (`id`, `nome_completo`, `cpf`, `sexo`, `nome_materno`, `endereco`, `telefone`, `login`, `perfil`, `cep`, `senha`, `data_nascimento`, `email`, `data_cadastro`) VALUES
(4, 'Luisa Mel Pinto', '897.375.710-53', 'feminino', 'Luisa Mel', 'Rua 2 Quadra 10', '(+55)21-987876567', 'melmel', 'master', NULL, '$2y$10$L9egWspQsfQHHHuVNHfrIeR0o/Ka0HY5EVA3WUb1briPXEvupq0vi', '1111-11-11', 'mel@email.com', '2025-11-22 06:33:36'),
(27, 'Liane Midia', '962.160.230-04', 'feminino', 'Liani Maria', 'Avenida do Estado, Centro, São Paulo, SP', '(+55)21-932439323', 'lialia', 'comum', '01025-020', '$2y$10$N4u/LF481Qc5t3QSOsmVvuwK7.5hcKZvqSB60Gir72rm5AIxtWL2i', '0000-00-00', 'liani@gmail.com', '2025-11-22 11:57:13'),
(28, 'Carol Moura Moura', '96216023004', 'feminino', 'Carol Maria', 'Avenida do Estado, Centro, São Paulo, SP', '(+55)21-932439323', 'carcar', 'comum', '01025-020', '$2y$10$t.gUEC0pGyhzEyVlQh0tCOQWDfHM8FNnAHv14k.vQfrxbzbFjhy0O', '4444-04-04', 'carol@gmail.com', '2025-11-22 12:02:06');

-- --------------------------------------------------------

--
-- Estrutura para tabela `logs_2fa`
--

CREATE TABLE `logs_2fa` (
  `id` int(11) NOT NULL,
  `usuario_id` int(11) NOT NULL,
  `nome_usuario` varchar(255) NOT NULL,
  `cpf` varchar(14) NOT NULL,
  `tipo_2fa` varchar(50) NOT NULL,
  `status` varchar(50) NOT NULL,
  `data_hora` timestamp NOT NULL DEFAULT current_timestamp(),
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Despejando dados para a tabela `logs_2fa`
--

INSERT INTO `logs_2fa` (`id`, `usuario_id`, `nome_usuario`, `cpf`, `tipo_2fa`, `status`, `data_hora`, `ip_address`, `user_agent`) VALUES
(1, 4, 'Luisa Mel Pinto', '89737571053', 'Mae', 'Sucesso', '2025-11-22 13:26:24', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36'),
(2, 4, 'Luisa Mel Pinto', '89737571053', 'Mae', 'Falha', '2025-11-22 13:37:09', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36'),
(3, 4, 'Luisa Mel Pinto', '89737571053', 'Mae', 'Falha', '2025-11-22 13:37:10', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36'),
(4, 4, 'Luisa Mel Pinto', '89737571053', 'Mae', 'Falha - 3 tentativas', '2025-11-22 13:37:11', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36'),
(5, 28, 'Carol Moura', '96216023004', 'Cep', 'Sucesso', '2025-11-22 13:38:22', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36'),
(6, 4, 'Luisa Mel Pinto', '89737571053', 'Mae', 'Sucesso', '2025-11-22 13:38:46', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36'),
(7, 4, 'Luisa Mel Pinto', '89737571053', 'Mae', 'Sucesso', '2025-11-22 13:43:32', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36 OPR/123.0.0.0'),
(8, 4, 'Luisa Mel Pinto', '89737571053', 'Nascimento', 'Sucesso', '2025-11-22 13:52:54', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36 OPR/123.0.0.0'),
(9, 4, 'Luisa Mel Pinto', '89737571053', 'Nascimento', 'Sucesso', '2025-11-22 13:55:43', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36 OPR/123.0.0.0'),
(10, 4, 'Luisa Mel Pinto', '89737571053', 'Mae', 'Sucesso', '2025-11-22 13:58:59', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36 OPR/123.0.0.0'),
(11, 28, 'Carol Moura Moura', '96216023004', 'Cep', 'Sucesso', '2025-11-22 14:00:12', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36 OPR/123.0.0.0'),
(12, 4, 'Luisa Mel Pinto', '89737571053', 'Mae', 'Sucesso', '2025-11-22 14:00:32', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36 OPR/123.0.0.0'),
(13, 28, 'Carol Moura Moura', '96216023004', 'Nascimento', 'Falha', '2025-11-22 14:06:11', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36 OPR/123.0.0.0'),
(14, 28, 'Carol Moura Moura', '96216023004', 'Nascimento', 'Sucesso', '2025-11-22 14:06:52', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36 OPR/123.0.0.0'),
(15, 4, 'Luisa Mel Pinto', '89737571053', 'Nascimento', 'Sucesso', '2025-11-22 14:07:03', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36 OPR/123.0.0.0'),
(16, 28, 'Carol Moura Moura', '96216023004', 'Cep', 'Falha', '2025-11-22 14:11:56', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36 OPR/123.0.0.0'),
(17, 28, 'Carol Moura Moura', '96216023004', 'Cep', 'Falha', '2025-11-22 14:11:57', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36 OPR/123.0.0.0'),
(18, 28, 'Carol Moura Moura', '96216023004', 'Cep', 'Falha - 3 tentativas', '2025-11-22 14:11:59', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36 OPR/123.0.0.0'),
(19, 4, 'Luisa Mel Pinto', '89737571053', 'Nascimento', 'Sucesso', '2025-11-22 14:12:09', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36 OPR/123.0.0.0'),
(20, 4, 'Luisa Mel Pinto', '89737571053', 'Mae', 'Sucesso', '2025-11-22 17:03:49', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36 OPR/123.0.0.0'),
(21, 4, 'Luisa Mel Pinto', '89737571053', 'Mae', 'Sucesso', '2025-11-22 17:11:25', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36 OPR/123.0.0.0');

--
-- Índices para tabelas despejadas
--

--
-- Índices de tabela `cad`
--
ALTER TABLE `cad`
  ADD PRIMARY KEY (`id`);

--
-- Índices de tabela `logs_2fa`
--
ALTER TABLE `logs_2fa`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_usuario_id` (`usuario_id`),
  ADD KEY `idx_data_hora` (`data_hora`),
  ADD KEY `idx_status` (`status`);

--
-- AUTO_INCREMENT para tabelas despejadas
--

--
-- AUTO_INCREMENT de tabela `cad`
--
ALTER TABLE `cad`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=29;

--
-- AUTO_INCREMENT de tabela `logs_2fa`
--
ALTER TABLE `logs_2fa`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=22;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
