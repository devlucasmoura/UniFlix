# 🎬 UniFlix - Plataforma de Streaming

## 📋 Sobre o Projeto

O **UniFlix** é uma plataforma de streaming completa desenvolvida para oferecer uma experiência cinematográfica única. O site oferece um catálogo diversificado com **40 títulos** entre filmes, séries e documentários, com foco em acessibilidade, segurança e uma interface moderna e intuitiva.

---

## ✨ Funcionalidades Principais

### 🎥 Catálogo Completo
- **40 títulos** disponíveis (filmes, séries e documentários)
- Sistema de busca e filtros por gênero e tipo
- Carrossel de destaques na página inicial
- Seções organizadas por categoria (Ação, Romance, Terror, Documentários, etc.)

### 🔐 Sistema de Autenticação
- Cadastro de usuários com validação completa
- Login seguro com criptografia de senhas (password_hash)
- Autenticação 2FA (dois fatores)
- Recuperação de senha
- Gerenciamento de sessões

### 👤 Perfil do Usuário
- Configurações personalizáveis
- Histórico de visualização
- Gerenciamento de conta

### 🎨 Acessibilidade
- **Modo Escuro/Claro**: Alternância entre temas com ícones intuitivos (🌙/🔆)
- **Zoom de Fonte**: Botões A+ e A- para aumentar/diminuir tamanho da fonte
- Preferências salvas no localStorage
- Interface totalmente responsiva

### 👨‍💼 Painel Administrativo
- Gerenciamento completo de usuários
- Visualização, edição e exclusão de contas
- Geração de relatórios em PDF
- Sistema de logs de atividades
- Controle de permissões

### 💳 Planos de Assinatura
- Plano Básico: R$ 19,90/mês
- Plano Premium: R$ 29,90/mês
- Plano Família: R$ 39,90/mês
- 30 dias grátis para novos usuários

### 🔔 Sistema de Notificações
- Notificações em tempo real
- Central de notificações integrada

---

## 🛠️ Tecnologias Utilizadas

### Frontend
- **HTML5** - Estrutura semântica
- **CSS3** - Estilização moderna e responsiva
- **JavaScript (Vanilla)** - Interatividade e funcionalidades dinâmicas

### Backend
- **PHP** - Lógica do servidor e processamento
- **MySQL** - Banco de dados relacional
- **Sessões PHP** - Gerenciamento de autenticação

### Segurança
- Criptografia de senhas com `password_hash()` e `password_verify()`
- Prepared Statements para prevenir SQL Injection
- Sanitização de dados de entrada
- Validação de formulários no cliente e servidor

---

## 📁 Estrutura do Projeto

```
uniflix_site/
├── CSS/                    # Estilos do site
│   ├── styles.css          # Estilos principais
│   ├── accessibility.css   # Estilos de acessibilidade
│   ├── admin-styles.css    # Estilos do painel admin
│   ├── cadastro-styles.css # Estilos de cadastro
│   ├── catalogo-styles.css  # Estilos do catálogo
│   ├── configuracoes-styles.css
│   ├── notifications.css
│   └── planos-styles.css
│
├── HTML/                   # Páginas PHP e HTML
│   ├── index.html          # Página inicial
│   ├── login.html          # Página de login
│   ├── login.php           # Processamento de login
│   ├── cadastro.html       # Página de cadastro
│   ├── processo_cadastro.php
│   ├── catalogo.html       # Catálogo de filmes
│   ├── planos.html         # Página de planos
│   ├── configuracoes.html  # Configurações do usuário
│   ├── admin.html          # Painel administrativo
│   ├── admin_usuarios.php  # Gerenciamento de usuários
│   ├── admin_editar.php    # Edição de usuários
│   ├── admin_excluir.php   # Exclusão de usuários
│   ├── admin_logs.php      # Logs do sistema
│   ├── admin_usuarios_pdf.php # Geração de PDF
│   ├── autenticacao_2fa.html # Autenticação 2FA
│   ├── autenticacao_2fa.php
│   ├── esqueci_senha.html  # Recuperação de senha
│   ├── conexao.php         # Conexão com banco de dados
│   ├── verificar_sessao.php
│   ├── registrar_log.php
│   └── logout.php
│
├── JS/                     # Scripts JavaScript
│   ├── index.js            # Lógica da página inicial
│   ├── catalogo.js         # Lógica do catálogo (40 filmes)
│   ├── auth.js             # Autenticação e sessões
│   ├── accessibility.js    # Recursos de acessibilidade
│   ├── admin.js            # Painel administrativo
│   ├── cad.js              # Cadastro de usuários
│   ├── notifications.js    # Sistema de notificações
│   └── hamburguer.js       # Menu mobile
│
├── IMG/                    # Imagens e capas
│   ├── apocalipse.jpg      # Capas dos filmes
│   ├── capitulo.jpg
│   ├── chuva.jpg
│   └── ... (40+ imagens)
│
├── mydb.sql                # Script do banco de dados
├── LISTA_COMPLETA_FILMES.txt # Lista de todos os títulos
└── README.md               # Este arquivo
```

---

## 🎬 Catálogo de Conteúdo

O UniFlix possui **40 títulos** organizados em:

### 📽️ Filmes de Ação (10)
- Ação Explosiva
- Apocalipse na UNISUAM
- Operação Resgate
- Velocidade Máxima
- Zona de Combate
- Corrida Contra o Tempo
- Vingança Silenciosa
- O Grande Assalto
- Caçadores de Tesouros
- Piratas do Caribe Moderno

### 📺 Séries de Suspense/Terror/Thriller (8)
- O Segredo do Bloco C
- Os Corredores do Medo
- A Sala 203
- Mistério Noir
- Conspiração Total
- Fantasmas do Passado
- Sobreviventes
- Detetives Particulares

### ❤️ Comédias Românticas (6)
- Presos no Elevador
- Chuva de Amor no Campus
- Amor Inesperado
- Verão do Amor
- Casamento às Cegas
- Amor em Paris

### 🎭 Dramas (8)
- Noites de Bonsucesso
- Nosso Capítulo
- The Mess of Class B
- Lágrimas do Destino
- Vidas Cruzadas
- Médicos de Plantão
- Família Unida
- Guerreiros do Futuro

### 📚 Documentários (5)
- Natureza Selvagem
- História da UNISUAM
- Oceanos Profundos
- Planeta Terra 2050
- Mistérios Antigos

### 🚀 Ficção Científica & Especiais (3)
- Invasão Alienígena
- A Última Fronteira
- Comédia Stand-Up

---

## 🚀 Como Instalar e Usar

### Pré-requisitos
- **XAMPP** (ou similar) com PHP 7.4+ e MySQL
- Navegador moderno (Chrome, Firefox, Edge, Safari)

### Passos de Instalação

1. **Clone ou copie o projeto** para a pasta `htdocs` do XAMPP:
   ```
   C:\xampp\htdocs\uniflix_site\
   ```

2. **Configure o banco de dados**:
   - Abra o phpMyAdmin (http://localhost/phpmyadmin)
   - Importe o arquivo `mydb.sql` para criar o banco de dados e tabelas
   - Verifique as configurações em `HTML/conexao.php`:
     ```php
     $host = "localhost";
     $usuario = "root";
     $senha = "";
     $banco = "mydb";
     ```

3. **Inicie o servidor**:
   - Abra o XAMPP Control Panel
   - Inicie o Apache e MySQL

4. **Acesse o site**:
   - Abra o navegador e acesse: `http://localhost/uniflix_site/`

---

## 🔧 Configurações Importantes

### Banco de Dados
O arquivo `HTML/conexao.php` contém as configurações de conexão. Ajuste conforme necessário:
```php
$host = "localhost";
$usuario = "root";
$senha = "";
$banco = "mydb";
```

### Estrutura da Tabela de Usuários
A tabela `cad` deve conter os seguintes campos principais:
- `id` (INT, AUTO_INCREMENT, PRIMARY KEY)
- `nome_completo` (VARCHAR)
- `email` (VARCHAR, UNIQUE)
- `senha` (VARCHAR) - armazenada com password_hash()
- `login` (VARCHAR)
- `data_nascimento` (DATE)
- `perfil` (VARCHAR) - 'usuario' ou 'admin'
- E outros campos conforme necessário

---

## 🎨 Recursos de Acessibilidade

### Modo Escuro/Claro
- Clique no botão 🌙/🔆 na barra de acessibilidade
- Alterna entre tema escuro (padrão) e tema claro (alto contraste)
- Preferência salva automaticamente

### Zoom de Fonte
- Use os botões **A+** para aumentar e **A-** para diminuir
- O zoom é aplicado proporcionalmente em todos os elementos
- Preferência salva automaticamente

### Responsividade
- Layout adaptável para desktop, tablet e mobile
- Menu hambúrguer para dispositivos móveis
- Grid responsivo para cards de filmes

---

## 🔐 Segurança

### Medidas Implementadas
- ✅ Senhas criptografadas com `password_hash()`
- ✅ Prepared Statements para prevenir SQL Injection
- ✅ Sanitização de dados de entrada
- ✅ Validação de sessões
- ✅ Autenticação 2FA disponível
- ✅ Proteção contra XSS

### Boas Práticas
- Nunca exponha credenciais do banco de dados
- Mantenha o PHP atualizado
- Use HTTPS em produção
- Faça backups regulares do banco de dados

---

## 👨‍💼 Painel Administrativo

### Funcionalidades do Admin
- **Visualizar Usuários**: Lista completa de usuários cadastrados
- **Editar Usuários**: Modificar dados de qualquer usuário
- **Excluir Usuários**: Remover contas do sistema
- **Gerar PDF**: Exportar lista de usuários em PDF
- **Visualizar Logs**: Histórico de atividades do sistema

### Acesso ao Painel
- Apenas usuários com `perfil = 'admin'` podem acessar
- Link disponível no menu após login como administrador

---

## 📱 Páginas do Site

### Públicas
- **index.html** - Página inicial com filme em destaque
- **catalogo.html** - Catálogo completo com filtros
- **planos.html** - Planos de assinatura
- **login.html** - Página de login
- **cadastro.html** - Página de cadastro
- **esqueci_senha.html** - Recuperação de senha

### Autenticadas
- **configuracoes.html** - Configurações do perfil
- **admin.html** - Painel administrativo (apenas admins)

---

## 🐛 Solução de Problemas

### Imagem não carrega
- Verifique se o caminho está correto (use caminhos relativos: `IMG/nome.jpg`)
- Confirme que a imagem existe na pasta `IMG/`
- Limpe o cache do navegador (Ctrl + Shift + Delete)

### Erro de conexão com banco
- Verifique se o MySQL está rodando no XAMPP
- Confirme as credenciais em `HTML/conexao.php`
- Verifique se o banco `mydb` foi criado

### Sessão não funciona
- Verifique se `session_start()` está sendo chamado
- Confirme que os cookies estão habilitados no navegador
- Verifique o caminho dos arquivos PHP

---

## 📝 Notas de Desenvolvimento

### Estrutura de Dados
O catálogo de filmes está definido em `JS/catalogo.js` com um array de objetos contendo:
- `id`, `title`, `type`, `year`, `duration`, `genre`, `description`, `rating`, `image`

### Sistema de Sessões
- Dados temporários são armazenados em `$_SESSION['usuario_temp']` após login
- Após autenticação 2FA, dados são movidos para `$_SESSION['usuario']`
- Sessões são verificadas em cada página protegida

### Logs do Sistema
- Atividades importantes são registradas via `registrar_log.php`
- Logs podem ser visualizados no painel administrativo

---

## 🎯 Melhorias Futuras

- [ ] Sistema de favoritos
- [ ] Histórico de visualização
- [ ] Recomendações personalizadas
- [ ] Player de vídeo integrado
- [ ] Sistema de avaliações e comentários
- [ ] Notificações push
- [ ] Integração com pagamento
- [ ] App mobile

---

## 📄 Licença

Este projeto foi desenvolvido para fins educacionais e acadêmicos.

---

## 👥 Desenvolvido por

**UniFlix Team** - Plataforma de Streaming

---

## 📞 Suporte

Para dúvidas ou problemas:
1. Verifique a seção "Solução de Problemas" acima
2. Consulte os logs do sistema no painel admin
3. Verifique o console do navegador (F12) para erros JavaScript

---

**Versão**: 2.0  
**Última atualização**: 2025

