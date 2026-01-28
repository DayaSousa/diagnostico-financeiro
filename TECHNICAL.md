# 🛠️ Documentação Técnica

## Arquitetura do Projeto

### Stack Técnico
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Sem dependências externas**: Carrega muito rápido
- **Responsivo**: Mobile-first design
- **Moderno**: ES6+, Flexbox/Grid, CSS Animations

### Estrutura de Arquivos

```
project/
├── index.html           # 272 linhas - 5 páginas SPA
├── styles.css           # 724 linhas - Estilos completos
├── script.js            # 216 linhas - Lógica da aplicação
├── README.md           # Guia geral
├── CUSTOMIZE.md        # Guia de customização
└── TECHNICAL.md        # Este arquivo
```

---

## 📄 index.html Detalhado

### Estrutura
O arquivo usa uma arquitetura de Single Page Application com 5 seções:

```
index.html (272 linhas)
├── <head>
│   ├── Meta tags (charset, viewport)
│   ├── Título
│   ├── Google Fonts (Playfair Display, Cormorant Garamond, Roboto)
│   └── Link stylesheet (styles.css)
├── <body>
│   ├── <!-- PÁGINA 1: LANDING -->
│   │   ├── hero-header
│   │   ├── storytelling-section (2x com .alternate)
│   │   ├── methodology-section
│   │   ├── results-section
│   │   ├── quote-section
│   │   ├── final-cta-section
│   │   └── footer
│   │
│   ├── <!-- PÁGINA 2: CONTATO -->
│   │   ├── form-header
│   │   ├── form-main
│   │   │   └── contact-form (name, phone, email)
│   │   └── sem footer
│   │
│   ├── <!-- PÁGINA 3: PERGUNTAS -->
│   │   ├── form-header
│   │   ├── form-main
│   │   │   └── questions-form (5 perguntas)
│   │   └── sem footer
│   │
│   ├── <!-- PÁGINA 4: RESULTADO -->
│   │   ├── form-header
│   │   ├── result-main
│   │   │   └── diagnostic-result (preenchido por JS)
│   │   └── footer
│   │
│   ├── <!-- PÁGINA 5: DIAGNÓSTICO DETALHADO -->
│   │   ├── form-header
│   │   ├── result-main
│   │   │   ├── detailed-diagnosis
│   │   │   ├── action-buttons (WhatsApp + Agenda)
│   │   │   └── footer-cta
│   │   └── footer
│   │
│   └── <script src="script.js"></script>
```

### IDs Importantes
```javascript
// Formulários
'contact-form'         // Coleta nome, telefone, email
'questions-form'       // 5 perguntas do diagnóstico

// Campos de entrada
'full-name', 'phone', 'email'

// Containers de resultado
'diagnostic-result'    // Resultado básico
'detailed-diagnosis'   // Diagnóstico detalhado
'cta-final'           // Para scrollToCTA()

// Páginas (navegação)
'page-landing', 'page-contact', 'page-questions', 'page-result', 'page-detailed'
```

### Perguntas (Estrutura)
```html
<div class="question">
  <label>PERGUNTA?</label>
  <div>
    <label><input type="radio" name="identificador" value="0"> Opção Fraca</label>
    <label><input type="radio" name="identificador" value="1"> Opção Média-Baixa</label>
    <label><input type="radio" name="identificador" value="2"> Opção Média</label>
    <label><input type="radio" name="identificador" value="4"> Opção Forte</label>
  </div>
</div>
```

**Nomes das perguntas** (não mudar!):
- `gastos` - Controle de gastos
- `poupanca` - Poupança
- `conhecimento` - Conhecimento financeiro
- `investimento` - Situação de investimento
- `objetivos` - Objetivos financeiros

---

## 🎨 styles.css Detalhado (724 linhas)

### Estrutura por Seção

#### 1. Imports e Resets (linhas 1-32)
```css
@import url('https://fonts.googleapis.com/css2?family=...');
* { scroll-behavior: smooth; }
body { font-family: 'Roboto', sans-serif; }
```

#### 2. Animações (linhas 33-110)
- `@keyframes fadeIn` - Fade simples
- `@keyframes slideInUp` - Sobe com fade
- `@keyframes fadeInScale` - Zoom com fade
- `@keyframes slideInDown` - Desce com fade
- `@keyframes float` - Flutuação infinita (20s)

#### 3. Estrutura Base (linhas 111-250)
- `.page` - Estilos base para páginas
- `.page.active` - Display flex para página ativa
- `.container` - Container principal
- Header, footer, buttons

#### 4. Hero Section (linhas 250-310)
```css
.hero-header {
  background: linear-gradient(135deg, rgba(73,0,0,0.8), rgba(100,0,0,0.8));
  padding: 80px 40px;
  text-align: center;
}
```

#### 5. Landing Page Sections (linhas 311-470)
- `.storytelling-section` - Seções narrativas
- `.story-content` - Conteúdo dentro de storytelling
- `.story-list` - Listas dentro de histórias
- `.methodology-section` - Seção de metodologia
- `.methodology-cards` - Cards 3 colunas
- `.results-section` - Seção de resultados
- `.result-item` - Itens de resultado

#### 6. Formulários (linhas 471-515)
```css
.form-header { background: linear-gradient(...); }
.form-main { padding: 40px; }
.form-group { margin-bottom: 25px; }
.question { background: #490000; }
```

#### 7. Resultados (linhas 516-540)
- `.result-actions` - Ações após resultado
- `.see-detailed-btn` - Botão de diagnóstico detalhado

#### 8. Página Detalhada (linhas 541-575)
```css
#detailed-diagnosis h3 { color: #490000; font-size: 28px; }
#detailed-diagnosis ol li::before { 
  background: #490000; 
  counter-increment: item;
}
```

#### 9. Botões de Ação (linhas 576-620)
- `.action-buttons` - Grid 1fr 1fr
- `.btn-action` - Base styling
- `.btn-action.whatsapp` - Verde #25D366
- `.btn-action.agenda` - Burgundy #490000

#### 10. Footer CTA (linhas 621-630)
```css
.footer-cta {
  text-align: center;
  padding: 25px 0;
  border-top: 1px solid #ddd;
}
```

#### 11. Media Queries (linhas 631-724)
- **768px**: Tablet layout
- **480px**: Mobile layout (completo)
- **360px**: Pequenos celulares

### CSS Grid/Flexbox

#### Grids Principais
```css
.methodology-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.action-buttons {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
}
```

#### Flexbox Principais
```css
.hero-content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.result-item {
  display: flex;
  align-items: flex-start;
  gap: 15px;
}
```

### Variáveis de Cor

```css
/* Primárias */
Burgundy Escuro: #490000
Burgundy Claro: #640000
Fundo: #e9e9e0
Texto: #333

/* Secundárias */
WhatsApp: #25D366
Verde Escuro: #1fa857
Shadow: rgba(73, 0, 0, 0.08)
Border: #ddd
```

---

## ⚙️ script.js Detalhado (216 linhas)

### Estrutura de Dados

#### Diagnósticos (6 níveis)
```javascript
const diagnostics = {
  0: { nivel, cor, descricao, recomendacoes: [] },
  1: { nivel, cor, descricao, recomendacoes: [] },
  // ... até 5
}
```

Cada nível contém:
- `nivel`: String (ex: "Crítico")
- `cor`: Hex color (ex: "#d32f2f")
- `descricao`: Descrição breve
- `recomendacoes`: Array de strings

### Funções Principais

#### 1. `goToPage(pageId)`
```javascript
function goToPage(pageId) {
  // Remove .active de todas as páginas
  // Adiciona .active à página específica
  // Scroll para topo
  // Se volta para landing, reseta forms
}
```

**Parâmetros válidos**:
- `'page-landing'`
- `'page-contact'`
- `'page-questions'`
- `'page-result'`
- `'page-detailed'`

#### 2. `scrollToCTA()`
```javascript
function scrollToCTA() {
  // Scroll suave até #cta-final
  // Usado no botão "Começar Agora"
}
```

#### 3. `calculateScore()`
```javascript
function calculateScore() {
  // Lê todas as opções do questions-form
  // Soma os valores (0, 1, 2, 4)
  // Retorna total (0-20)
}
```

**Lógica**:
- Máximo: 20 pontos (4 + 4 + 4 + 4 + 4)
- Mínimo: 0 pontos

#### 4. `getDiagnosticLevel(score)`
```javascript
function getDiagnosticLevel(score) {
  if (score === 0) return diagnostics[0];      // Crítico
  else if (score <= 2) return diagnostics[1];  // Muito Baixo
  else if (score <= 5) return diagnostics[2];  // Baixo
  else if (score <= 10) return diagnostics[3]; // Moderado
  else if (score <= 15) return diagnostics[4]; // Bom
  else return diagnostics[5];                   // Excelente
}
```

**Mapeamento de Scores**:
```
0     → Nível 0 (Crítico)
1-2   → Nível 1 (Muito Baixo)
3-5   → Nível 2 (Baixo)
6-10  → Nível 3 (Moderado)
11-15 → Nível 4 (Bom)
16-20 → Nível 5 (Excelente)
```

#### 5. `displayDiagnostic(diagnostic, score)`
```javascript
function displayDiagnostic(diagnostic, score) {
  // Armazena dados globais (currentScore, currentDiagnostic, userContact)
  // Monta HTML para #diagnostic-result
  // Navega para page-result
}
```

#### 6. `generateDetailedDiagnosis()`
```javascript
function generateDetailedDiagnosis() {
  // Verifica currentDiagnostic
  // Monta HTML detalhado baseado no nível
  // Insere em #detailed-diagnosis
  // Navega para page-detailed
}
```

**Componentes do HTML detalhado**:
- Título (emoji + nível)
- Parágrafo introdutório
- Análise detalhada (ul)
- Plano de ação (ol com números em círculos)
- Próximo passo recomendado (ul)

### Variáveis Globais

```javascript
let currentScore = 0;           // Pontuação total (0-20)
let currentDiagnostic = null;   // Objeto do diagnóstico
let userContact = {};           // { name, phone, email }
```

### Event Listeners

#### Form de Contato
```javascript
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  // Validar nome, telefone, email
  // Validar formato de email
  // Ir para page-questions se OK
})
```

**Validações**:
- Nome: não vazio
- Telefone: não vazio
- Email: não vazio + regex de email

#### Form de Perguntas
```javascript
document.getElementById('questions-form').addEventListener('submit', function(e) {
  e.preventDefault();
  // Verificar se todas 5 perguntas foram respondidas
  // Calcular score
  // Obter diagnóstico
  // Exibir resultado
})
```

**Perguntas obrigatórias**:
- gastos
- poupanca
- conhecimento
- investimento
- objetivos

#### Botão Ver Diagnóstico Detalhado
```javascript
document.addEventListener('DOMContentLoaded', function() {
  const detailedBtn = document.querySelector('.see-detailed-btn');
  if (detailedBtn) {
    detailedBtn.addEventListener('click', generateDetailedDiagnosis);
  }
})
```

---

## 🔄 Fluxo de Dados

```
Landing Page
    ↓
User clica "Começar"
    ↓
Contact Form
    ↓ (submit)
Validação (nome, email, telefone)
    ↓
Questions Form
    ↓ (submit)
calculateScore()
    ↓
getDiagnosticLevel(score)
    ↓
displayDiagnostic()
    ↓
Result Page (exibe resultado básico)
    ↓
User clica "Ver Diagnóstico Detalhado"
    ↓
generateDetailedDiagnosis()
    ↓
Detailed Page (análise + recomendações + ações)
```

---

## 📱 Responsividade Detalhada

### Breakpoints
```css
768px  - Tablet (landscape)
480px  - Mobile (portrait)
360px  - Pequenos celulares
```

### Mudanças por Breakpoint

#### 768px (Tablet)
- Padding reduzido: 60px → 40px
- Font sizes reduzidas
- Grids de 3 colunas → 1 coluna

#### 480px (Mobile)
- Font base: 14px
- Padding mais agressivo
- Botões: 16px padding
- Inputs: 11px padding
- Espaçamento reduzido

#### 360px (Mini)
- Font titles reduzidas
- Padding extremamente comprimido
- Botões: 14px padding

---

## 🎯 Fluxo Completo do Usuário

### 1. Visita Landing (page-landing)
```
VÊ: Hero header + storytelling sections + metodologia + CTA
FAZ: Clica "Começar Agora" ou "Começar Meu Diagnóstico"
VAI PARA: page-contact
```

### 2. Preenche Contato (page-contact)
```
PREENCHE: Nome, Telefone, Email
VALIDA: Todos campos obrigatórios + email válido
CLICA: Continuar
VAI PARA: page-questions
```

### 3. Responde Quiz (page-questions)
```
RESPONDE: 5 perguntas sobre financeiro
VALIDA: Todas 5 perguntas respondidas
CLICA: Enviar Respostas
CALCULA: Score (0-20)
VAI PARA: page-result
```

### 4. Vê Resultado (page-result)
```
VÊ: Nível diagnóstico + pontuação + recomendações iniciais
CLICA: Ver Diagnóstico Detalhado
VAI PARA: page-detailed
```

### 5. Vê Diagnóstico Detalhado (page-detailed)
```
VÊ: 
  - Análise detalhada (6 parágrafos)
  - Plano de ação (4 passos numerados)
  - Próximo passo recomendado
  
CLICA: WhatsApp ou Agendar
ABRE: WhatsApp ou calendário em nova aba
```

---

## 🚀 Performance

### Otimizações
- ✅ Sem frameworks pesados
- ✅ CSS crítico inline
- ✅ Fontes do Google (otimizadas)
- ✅ Sem imagens grandes
- ✅ JavaScript comprimido (216 linhas)

### Tempo de Carga
- HTML: ~10KB
- CSS: ~25KB
- JS: ~7KB
- **Total: ~42KB** (muito rápido!)

### Mobile Performance
- Usa Roboto para corpo (otimizado para mobile)
- Font display: swap (carrega rápido)
- Scroll behavior: smooth (nativo do navegador)

---

## 🔐 Segurança

### Validações
✅ Validate email com regex
✅ Required fields check
✅ No SQL injection (apenas JavaScript)
✅ Links externos com target="_blank"

### Não Há
❌ Backend (nada para ser hackeado)
❌ Banco de dados
❌ Autenticação
❌ Senhas armazenadas

---

## 🐛 Debugging

### Console Útil
```javascript
// Ver score atual
console.log(currentScore);

// Ver diagnóstico
console.log(currentDiagnostic);

// Forçar navegação
goToPage('page-result');

// Verificar form
console.log(new FormData(document.getElementById('contact-form')));
```

### Erros Comuns

| Erro | Causa | Solução |
|------|-------|---------|
| "Cannot read property of null" | Elemento ID não existe | Verifique nomes dos IDs |
| Formulário não envia | Script não carregado | Verifique path de `script.js` |
| CSS não aplica | Arquivo não linkado | Verifique `<link rel="stylesheet">` |
| Diagnóstico não muda | Pergunta não respondida | Validar todas 5 questões |

---

## 📈 Extensões Futuras

### Fácil Adicionar
1. Analytics (Google Analytics)
2. Email integration (EmailJS)
3. Chat (Intercom, Drift)
4. A/B testing (Optimizely)

### Médio Adicionar
1. Backend (Node.js/Python)
2. Database (Firebase/MongoDB)
3. Admin panel
4. Email reports automáticos

### Difícil Adicionar
1. ML predictions
2. Multi-language
3. Dark mode complexo
4. Real-time collaboration

---

**Documentação Técnica Completa**  
_Última atualização: 2024_
