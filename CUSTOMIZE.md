# 🎯 Guia Prático de Customização

## Alterações Rápidas (Sem Programação)

### 1️⃣ Mudar Número do WhatsApp

**Arquivo**: `index.html`  
**Linha**: ~250

Procure por:
```html
<a href="https://wa.me/5511999999999?text=Olá%20Dayanne%20Sousa!%20Gostaria%20de%20agendar%20uma%20consulta%20de%20planejamento%20financeiro." target="_blank" class="btn-action whatsapp">
```

**Substitua `5511999999999` pelo seu número:**
- **Formato correto**: +55 + DDD + número (sem caracteres especiais)
- **Exemplo**: `5511987654321` (São Paulo, celular 98765-4321)

O número aparecerá no WhatsApp Web quando alguém clicar no botão.

### 2️⃣ Mudar Link de Agendamento

**Arquivo**: `index.html`  
**Linha**: ~253

Procure por:
```html
<a href="https://calendar.google.com/calendar/u/0/r" target="_blank" class="btn-action agenda">
```

**Opções de agendamento (substitua a URL):**

#### Calendly (Recomendado)
```
https://calendly.com/seu-usuario/30min
```

#### Agendor (Brasileiro)
- Acesse: https://agendor.com.br
- Configure seu calendário
- Copie o link de agendamento gerado

#### Google Calendar
- Crie um formulário no Google Forms
- Link do formulário vai aqui

#### Acuity Scheduling
```
https://yourdomain.acuityscheduling.com/schedule.php
```

### 3️⃣ Mudar Textos Principais

**Arquivo**: `index.html`

| Seção | Linha | Texto a Mudar |
|-------|-------|---|
| Título Hero | ~17 | "Diagnóstico Financeiro Personalizado" |
| Subtítulo | ~18 | "Entenda sua relação com o dinheiro em 5 minutos" |
| Autor | Várias | "Dayanne Sousa" → seu nome |

### 4️⃣ Mudar Cores

**Arquivo**: `styles.css`

Use Ctrl+H (Find & Replace) para substituir:

| Cor | Encontrar | Substitua por | Uso |
|-----|-----------|---|---|
| Burgundy | `#490000` | seu color | Botões, headings |
| Fundo | `#e9e9e0` | seu color | Background principal |
| WhatsApp | `#25D366` | seu color | Botão WhatsApp |
| Texto | `#333` | seu color | Texto corpo |

**Exemplo de cores bonitas:**
- Ouro: `#D4AF37`
- Teal: `#008080`
- Rosa: `#C71585`
- Azul marinho: `#001f3f`

### 5️⃣ Mudar Perguntas do Diagnóstico

**Arquivo**: `index.html`  
**Linhas**: ~177-220

Cada pergunta tem 4 opções com valores (0, 1, 2, 4 pontos):

```html
<div class="question">
  <label>SUA PERGUNTA AQUI?</label>
  <div>
    <label><input type="radio" name="pergunta-id" value="0"> Opção 1</label>
    <label><input type="radio" name="pergunta-id" value="1"> Opção 2</label>
    <label><input type="radio" name="pergunta-id" value="2"> Opção 3</label>
    <label><input type="radio" name="pergunta-id" value="4"> Opção 4</label>
  </div>
</div>
```

⚠️ **NÃO mude os `name` ou `value` - isso quebra a lógica!**

### 6️⃣ Adicionar/Mudar Recomendações

**Arquivo**: `script.js`  
**Linhas**: ~25-100

Procure pela seção `diagnostics`:

```javascript
const diagnostics = {
  0: {
    nivel: "Crítico",
    descricao: "Sua situação financeira está crítica.",
    recomendacoes: [
      "Recomendação 1",
      "Recomendação 2",
      "Recomendação 3",
      "Recomendação 4"
    ]
  },
  // ...continue para outros níveis
}
```

Mude o `descricao` e a lista de `recomendacoes` para cada nível (0-5).

### 7️⃣ Mudar Fontes

**Arquivo**: `index.html`  
**Linha**: ~6

```html
<link href="https://fonts.googleapis.com/css2?family=FONTE1:wght@400;700&family=FONTE2:wght@400;700&display=swap" rel="stylesheet">
```

**Fontes populares do Google Fonts:**
- Montserrat (moderna)
- Lato (limpa)
- Poppins (contemporary)
- Merriweather (elegante)

Depois, atualize no CSS:
```css
font-family: 'NOVA-FONTE', sans-serif;
```

---

## Alterações Técnicas (Requer Programação)

### 8️⃣ Modificar a Lógica de Scoring

**Arquivo**: `script.js`  
**Função**: `getDiagnosticLevel(score)`

Atual:
```javascript
if (score === 0) return diagnostics[0];
else if (score <= 2) return diagnostics[1];
else if (score <= 5) return diagnostics[2];
else if (score <= 10) return diagnostics[3];
else if (score <= 15) return diagnostics[4];
else return diagnostics[5];
```

Customize os limites conforme necessário.

### 9️⃣ Adicionar Validação de Email Personalizada

**Arquivo**: `script.js`  
**Linha**: ~185

Atualmente valida apenas formato básico. Para adicionar domínios bloqueados:

```javascript
const blockedDomains = ['tempmail.com', '10minutemail.com'];
const userDomain = email.split('@')[1];
if (blockedDomains.includes(userDomain)) {
  alert('Email temporário não permitido!');
  return;
}
```

### 🔟 Integrar com Email (EmailJS)

Para enviar diagnóstico por email automaticamente:

```javascript
// No topo do script.js, adicione:
emailjs.init("SUA_PUBLIC_KEY");

// No final da função displayDiagnostic:
emailjs.send("SUA_SERVICE_ID", "SUA_TEMPLATE_ID", {
  to_email: userContact.email,
  user_name: userContact.name,
  score: currentScore,
  level: currentDiagnostic.nivel
});
```

Cadastre-se em: https://www.emailjs.com

---

## 🚀 Deploy (Colocar Online)

### Opção 1: Netlify (Recomendado)
1. Vá para https://netlify.com
2. Clique em "Drop files to deploy"
3. Arraste a pasta com os arquivos
4. Sua URL estará em: `seunome.netlify.app`

### Opção 2: GitHub Pages
1. Crie um repositório no GitHub
2. Suba os arquivos
3. Vá em Settings > Pages
4. Selecione branch "main"
5. URL estará em: `seu-usuario.github.io/repo-name`

### Opção 3: Seu Próprio Servidor
1. FTP/SSH os arquivos para seu hosting
2. Aponte o domínio para o diretório
3. Pronto!

---

## ✅ Checklist de Customização

- [ ] Número WhatsApp atualizado
- [ ] Link de agendamento correto
- [ ] Seu nome no lugar de "Dayanne Sousa"
- [ ] Textos personalizados
- [ ] Cores ajustadas
- [ ] Perguntas customizadas (se necessário)
- [ ] Recomendações personalizadas
- [ ] Testado em mobile
- [ ] Site publicado online

---

## 🆘 Troubleshooting

| Problema | Solução |
|----------|---------|
| Botões não aparecem | Limpe cache (Ctrl+Shift+Delete) |
| Link WhatsApp não funciona | Use formato correto: 5511987654321 |
| Diagnóstico não muda | Verifique se todas 5 perguntas foram respondidas |
| CSS não carrega | Verifique se os arquivos estão no mesmo diretório |
| Cores parecem erradas | Atualize os valores hex no styles.css |

---

## 📞 Próximos Passos Recomendados

1. **Integrar Analytics**: Google Analytics para acompanhar visitantes
2. **Adicionar Chat**: Chatbot com Drift ou Intercom
3. **Email Marketing**: Integrar com Mailchimp para lista
4. **CRM**: Conectar com Hubspot para gerenciar leads
5. **A/B Testing**: Testar diferentes títulos e botões

---

**Desenvolvido com ❤️ para Dayanne Sousa**  
_Última atualização: 2024_
