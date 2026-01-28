# ✅ TESTE FUNCIONAL RÁPIDO

## 🧪 Teste Cada Página em 5 Minutos

### Página 1: Landing Page ✅
- [ ] Página carrega sem erros
- [ ] Títulos aparecem ("Diagnóstico Financeiro Personalizado")
- [ ] Imagens/Cores aparecem corretamente
- [ ] Botão "Começar Agora" funciona (scroll)
- [ ] Botão "Começar Meu Diagnóstico" funciona (vai para contato)
- [ ] Footer visível no final

**Teste**: Clique "Começar Meu Diagnóstico"

---

### Página 2: Seu Dados (Contato) ✅
- [ ] Botão "← Voltar" funciona
- [ ] 3 campos aparecem (nome, telefone, email)
- [ ] Campos são obrigatórios

**Testes**:
1. Tente enviar vazio → mensagem "Por favor, preencha o nome"
2. Tente enviar email inválido → mensagem "Email válido"
3. Preencha tudo e clique "Continuar"

**Dados de teste**:
```
Nome: João Silva
Telefone: 11987654321
Email: joao@email.com
```

---

### Página 3: Perguntas (Quiz) ✅
- [ ] 5 perguntas aparecem
- [ ] Cada pergunta tem 4 opções
- [ ] Radio buttons funcionam
- [ ] Botão "← Voltar" funciona

**Teste**:
1. Deixe vazio e clique "Enviar" → mensagem "responda todas"
2. Responda todas e clique "Enviar"

**Respostas de teste** (resultado = 16 = "Bom"):
```
Pergunta 1: Opção 4 (Controle mensal) = 4 pts
Pergunta 2: Opção 4 (Todo mês planejado) = 4 pts
Pergunta 3: Opção 2 (Intermediário) = 2 pts
Pergunta 4: Opção 4 (Carteira diversificada) = 4 pts
Pergunta 5: Opção 4 (Claros com estratégia) = 2 pts
TOTAL: 16 pts = "Bom"
```

---

### Página 4: Resultado ✅
- [ ] Nível diagnóstico aparece
- [ ] Score aparece (ex: "16 / 20")
- [ ] Recomendações listadas
- [ ] Botão "Ver Diagnóstico Detalhado" funciona
- [ ] Botão "← Início" funciona

**Esperado para teste acima**:
- Nível: "Bom" (cor verde)
- Descrição: "Você está no caminho certo"
- Score: "16 / 20"
- 4 recomendações aparecem

**Teste**: Clique "Ver Diagnóstico Detalhado"

---

### Página 5: Diagnóstico Detalhado ✅
- [ ] Análise detalhada aparece (múltiplos parágrafos)
- [ ] Plano de ação com números aparece
- [ ] Próximo passo mencionado
- [ ] Botão WhatsApp aparece (verde)
- [ ] Botão Agendar aparece (burgundy)
- [ ] Botão "← Voltar" funciona

**Testes**:
1. Clique "Conversar no WhatsApp" → abre WhatsApp
2. Clique "Agendar Consulta" → abre calendário

**Esperado**:
- Links abrem em nova aba
- Se tem WhatsApp instalado, abre conversas
- Se tem calendário, abre agendamento

---

## 🔢 Teste de Scoring (Todos os 6 Níveis)

### Teste Nível 0: CRÍTICO (0 pontos)
Respostas: 0, 0, 0, 0, 0
- Esperado: "Crítico" (vermelho) com 🚨
- Descrição: "Você precisa de ajuda urgente"

### Teste Nível 1: MUITO BAIXO (2 pontos)
Respostas: 1, 1, 0, 0, 0
- Esperado: "Muito Baixo" (laranja)
- Score: 2 / 20

### Teste Nível 2: BAIXO (5 pontos)
Respostas: 2, 1, 1, 1, 0
- Esperado: "Baixo" (laranja-claro)
- Score: 5 / 20

### Teste Nível 3: MODERADO (10 pontos)
Respostas: 2, 2, 2, 2, 2
- Esperado: "Moderado" (amarelo) com 💪
- Score: 10 / 20

### Teste Nível 4: BOM (15 pontos)
Respostas: 4, 4, 2, 4, 1
- Esperado: "Bom" (verde) com 🌟
- Score: 15 / 20

### Teste Nível 5: EXCELENTE (20 pontos)
Respostas: 4, 4, 4, 4, 4
- Esperado: "Excelente" (verde-escuro) com 👑
- Score: 20 / 20

---

## 📱 Teste Mobile (Redimensionar Navegador)

### Desktop (> 1200px)
- [ ] Layout completo
- [ ] Cards em 3 colunas
- [ ] Texto confortável

**Teste**: Redimensione para 1400px

### Tablet (768px - 1199px)
- [ ] Cards em 1 coluna
- [ ] Texto reduzido mas legível
- [ ] Spacing ajustado

**Teste**: Redimensione para 850px

### Mobile (480px - 767px)
- [ ] Tudo em 1 coluna
- [ ] Botões com 44px+ de altura
- [ ] Inputs com 40px+ de altura
- [ ] Sem overflow horizontal
- [ ] Totalmente navegável com dedos

**Teste**: Redimensione para 480px
- [ ] Formulários visíveis
- [ ] Botões clicáveis
- [ ] Texto não cortado

### Mini (< 360px)
- [ ] Tudo ainda visível
- [ ] Sem quebra de layout
- [ ] Ainda usável

**Teste**: Redimensione para 360px

---

## 🌍 Teste em Navegadores

- [ ] Chrome (versão recente)
- [ ] Firefox (versão recente)
- [ ] Safari (se tiver Mac)
- [ ] Edge (se tiver Windows)

**Teste**: Cada navegador deve mostrar:
- Todas as cores corretas
- Animações suaves
- Formulários funcionando
- Nenhum erro no console (F12)

---

## 🚀 Teste de Performance

### Console (F12)
- [ ] Nenhum erro em vermelho
- [ ] Nenhum warning em amarelo
- [ ] Console limpo

**Comando teste**:
```javascript
// No console, execute:
console.log('Site carregando:', new Date().getTime() - performance.timing.navigationStart + 'ms')
```

Esperado: < 1000ms (1 segundo)

---

## 🔐 Teste de Segurança

- [ ] Links abrem com `target="_blank"`
- [ ] Formulário não envia dados para servidor estranho
- [ ] Sem console errors de script injection
- [ ] Email validado com regex
- [ ] Sem dados sensíveis expostos

---

## 📊 Teste de Validação

### Validação de Contato
- [ ] Nome vazio → erro
- [ ] Telefone vazio → erro
- [ ] Email vazio → erro
- [ ] Email inválido → erro
- [ ] Tudo preenchido → OK

### Validação de Quiz
- [ ] Deixar vazio → erro "responda todas"
- [ ] Responder apenas 4 → erro
- [ ] Responder todas 5 → OK

### Cálculo de Score
- [ ] Score soma corretamente (0-20)
- [ ] Nível mapeia corretamente
- [ ] Recomendações personalizadas
- [ ] Diagnóstico detalhado customizado

---

## 🎯 Teste Completo do Fluxo

1. **Abre landing**
   - [ ] Página carrega

2. **Clica "Começar Meu Diagnóstico"**
   - [ ] Vai para contato

3. **Preenche contato**
   ```
   Nome: Teste Silva
   Telefone: 11987654321
   Email: teste@exemplo.com
   ```
   - [ ] Valida e avança

4. **Responde todas as 5 perguntas**
   - [ ] Todas selecionadas

5. **Clica "Enviar Respostas"**
   - [ ] Calcula score
   - [ ] Mostra resultado com nível

6. **Vê resultado e clica "Ver Diagnóstico Detalhado"**
   - [ ] Carrega página detalhada
   - [ ] Mostra análise customizada

7. **Clica "Conversar no WhatsApp"**
   - [ ] Abre WhatsApp em nova aba

8. **Voltar com "← Voltar"**
   - [ ] Volta para resultado

9. **Clica "← Início"**
   - [ ] Volta para landing
   - [ ] Formulário resetado

**Resultado Final**: ✅ Fluxo completo funcionando!

---

## 🎨 Teste Visual

### Cores
- [ ] Burgundy (#490000) aparece corretamente
- [ ] Fundo (#e9e9e0) aparece corretamente
- [ ] WhatsApp verde (#25D366) aparece corretamente
- [ ] Textos (#333) legíveis

### Fontes
- [ ] Títulos em Playfair Display (elegante, serif)
- [ ] Corpo em Roboto (limpa, sans-serif)
- [ ] Tamanhos proporcionais
- [ ] Espacing consistente

### Animações
- [ ] Fade in da landing page
- [ ] Slide in das cards
- [ ] Hover dos botões com transform
- [ ] Transições suaves (0.3-0.8s)

---

## ✅ CHECKLIST FINAL

- [ ] index.html funciona perfeitamente
- [ ] styles.css carrega corretamente
- [ ] script.js executa sem erros
- [ ] Todas as 5 páginas navegáveis
- [ ] Formulários validam corretamente
- [ ] Scoring calcula (0-20)
- [ ] 6 níveis funcionam
- [ ] Diagnóstico detalhado customizado
- [ ] Responsivo em todos tamanhos
- [ ] Sem erros no console
- [ ] Links funcionam
- [ ] Animações suaves

---

## 🎉 STATUS

Se passou em todos os testes acima:

### ✨ SEU SITE ESTÁ 100% FUNCIONAL ✨

Próximo passo: **Publique online!**

Vá ao arquivo: **QUICKSTART.md**

---

**Tempo total de teste**: ~15 minutos  
**Dificuldade**: Fácil  
**Resultado**: Site profissional pronto para clientes
