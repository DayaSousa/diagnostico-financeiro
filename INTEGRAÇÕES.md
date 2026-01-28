# 🔌 Guia de Integrações e Extensões

## 1️⃣ Google Analytics (Rastrear Visitantes)

### Instalação Rápida

Adicione isso no `<head>` do `index.html`, antes da tag `</head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

**Substituir `G-XXXXXXXXXX` pelo seu ID do Google Analytics**

### Como Obter ID
1. Vá para: https://analytics.google.com
2. Clique em "Criar propriedade"
3. Preencha informações do site
4. Copie o ID (começa com G-)

### O Que Será Rastreado
- Visitantes únicos
- Tempo no site
- Páginas visitadas
- Taxa de rejeição
- Cliques em botões (com eventos customizados)

---

## 2️⃣ EmailJS (Enviar Diagnóstico por Email)

### Setup

**Passo 1**: Vá para https://www.emailjs.com e se cadastre (grátis)

**Passo 2**: Adicione isso no início de `script.js`:

```javascript
// EmailJS Setup
emailjs.init("YOUR_PUBLIC_KEY"); // Substituir pela sua chave

// Adicione essa função
function sendDiagnosticEmail() {
  const templateParams = {
    user_name: userContact.name,
    user_email: userContact.email,
    diagnostic_level: currentDiagnostic.nivel,
    score: currentScore + "/20",
    recommendations: currentDiagnostic.recomendacoes.join(", ")
  };

  emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
    .then(function(response) {
      console.log('Email enviado!', response.status);
    }, function(error) {
      console.log('Erro ao enviar email', error);
    });
}
```

**Passo 3**: Chame a função após exibir resultado:

No final de `displayDiagnostic()`, adicione:
```javascript
sendDiagnosticEmail(); // Isso vai enviar o diagnóstico
```

### Obter Chaves
1. No dashboard do EmailJS
2. Vá em "Account" → copy "Public Key"
3. Vá em "Email Services" → create service (Gmail, Outlook, etc)
4. Copy "Service ID"
5. Vá em "Email Templates" → create template
6. Copy "Template ID"

---

## 3️⃣ Calendly (Agendamento Profissional)

### Setup Rápido

**Passo 1**: Cadastre-se em https://calendly.com (grátis/pago)

**Passo 2**: Configure seus horários e serviços

**Passo 3**: No `index.html`, atualize o link:

```html
<!-- ANTES -->
<a href="https://calendar.google.com/calendar/u/0/r" target="_blank" class="btn-action agenda">

<!-- DEPOIS -->
<a href="https://calendly.com/seu-usuario/consulta-30min" target="_blank" class="btn-action agenda">
```

Substitua `seu-usuario` pelo seu username no Calendly.

### Integração Avançada (Popup)

Se quiser que o Calendly abra em popup dentro do site:

```html
<!-- No final de index.html, antes de </body> -->
<script type="text/javascript" src="https://assets.calendly.com/assets/external/widget.js"></script>

<!-- Altere o link para abrir em Calendly -->
<a href="javascript:Calendly.initPopupWidget({url: 'https://calendly.com/seu-usuario/consulta-30min'});" class="btn-action agenda">
  📅 Agendar Consulta
</a>
```

---

## 4️⃣ Intercom (Chat em Tempo Real)

### Instalação

Adicione no `<head>` do `index.html`:

```html
<script>
  window.intercomSettings = {
    api_base: "https://api-iam.intercom.io",
    app_id: "SEU_APP_ID"
  };
</script>
<script async id="IntercomMessenger" src="https://widget.intercom.io/widget/SEU_APP_ID"></script>
```

**Obtém APP_ID em**: https://app.intercom.com/settings/installation

### Customizar Mensagem Inicial

```javascript
window.intercomSettings = {
  api_base: "https://api-iam.intercom.io",
  app_id: "SEU_APP_ID",
  name: userContact.name,
  email: userContact.email,
  custom_attributes: {
    score: currentScore,
    diagnostic_level: currentDiagnostic.nivel
  }
};
```

---

## 5️⃣ Firebase (Banco de Dados + Analytics)

### Setup Básico

**Passo 1**: Vá para https://firebase.google.com e crie projeto

**Passo 2**: Copie o config e adicione ao `index.html` (no `<head>`):

```html
<script src="https://www.gstatic.com/firebasejs/10.0.0/firebase-app.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.0.0/firebase-firestore.js"></script>
<script>
  const firebaseConfig = {
    apiKey: "SEU_API_KEY",
    authDomain: "seu-projeto.firebaseapp.com",
    projectId: "seu-projeto",
    storageBucket: "seu-projeto.appspot.com",
    messagingSenderId: "SEU_ID",
    appId: "SEU_APP_ID"
  };

  firebase.initializeApp(firebaseConfig);
  const db = firebase.firestore();
</script>
```

**Passo 3**: Salve diagnósticos no Firestore:

No final de `displayDiagnostic()` no `script.js`:

```javascript
// Salvar diagnóstico no Firebase
db.collection("diagnosticos").add({
  name: userContact.name,
  email: userContact.email,
  phone: userContact.phone,
  score: currentScore,
  level: currentDiagnostic.nivel,
  timestamp: new Date(),
  recommendations: currentDiagnostic.recomendacoes
}).then((docRef) => {
  console.log("Diagnóstico salvo com ID:", docRef.id);
}).catch((error) => {
  console.error("Erro ao salvar:", error);
});
```

### Acessar Dados
Vá em Firebase Console → Firestore Database para ver todos os diagnósticos

---

## 6️⃣ Mailchimp (Email Marketing)

### Setup

**Passo 1**: Cadastre-se em https://mailchimp.com (grátis)

**Passo 2**: Crie uma lista de contatos

**Passo 3**: Pegue o Form Action URL:
- Vá em "Audience" → "Signup forms" → "Embedded forms"
- Copie a URL do formulário

**Passo 4**: Adicione no final de `script.js`:

```javascript
function subscribeToMailchimp(email, name) {
  const form = document.createElement('form');
  form.method = 'post';
  form.action = 'https://seu-dominio.us20.list-manage.com/subscribe/post';
  form.style.display = 'none';
  
  const emailInput = document.createElement('input');
  emailInput.type = 'email';
  emailInput.name = 'EMAIL';
  emailInput.value = email;
  form.appendChild(emailInput);
  
  const nameInput = document.createElement('input');
  nameInput.type = 'text';
  nameInput.name = 'FNAME';
  nameInput.value = name;
  form.appendChild(nameInput);
  
  document.body.appendChild(form);
  form.submit();
}
```

**Passo 5**: Chame após enviar contato:

No final do event listener de `contact-form`, adicione:
```javascript
subscribeToMailchimp(email, name);
```

---

## 7️⃣ Zapier (Automação)

### Usar Zapier para Conectar Tudo

Zapier pode automatizar o fluxo completo sem código:

**Exemplo**: Quando alguém completa diagnóstico:
1. Enviar email via Gmail
2. Salvar em Google Sheets
3. Enviar notificação no Slack
4. Adicionar a Mailchimp
5. Criar contato no Pipedrive

### Setup Básico

**Passo 1**: Vá em https://zapier.com

**Passo 2**: Crie um "Zap" com webhook:
- Trigger: Webhook (recebe dados do seu site)
- Action: Escolha o que fazer (email, Google Sheets, etc)

**Passo 3**: Copie a URL do webhook

**Passo 4**: No final de `displayDiagnostic()` em `script.js`:

```javascript
// Enviar para Zapier
fetch('SEU_WEBHOOK_URL', {
  method: 'POST',
  body: JSON.stringify({
    name: userContact.name,
    email: userContact.email,
    phone: userContact.phone,
    score: currentScore,
    level: currentDiagnostic.nivel,
    recommendations: currentDiagnostic.recomendacoes
  })
}).catch(err => console.error('Erro Zapier:', err));
```

---

## 8️⃣ Dark Mode (Tema Escuro)

### Implementação

Adicione isso no final de `styles.css`:

```css
/* Dark Mode */
@media (prefers-color-scheme: dark) {
  body {
    background-color: #1a1a1a;
    color: #e9e9e0;
  }

  .page {
    background-color: #2a2a2a;
  }

  .hero-header {
    background: linear-gradient(135deg, rgba(120, 0, 0, 0.8), rgba(150, 0, 0, 0.8));
  }

  .storytelling-section,
  .methodology-section,
  .results-section,
  .detailed-section {
    background: #333;
    color: #e9e9e0;
  }

  .method-card,
  .question {
    background: #444;
    color: #e9e9e0;
  }

  .form-group input,
  .form-group label {
    color: #e9e9e0;
  }
}
```

O site automaticamente ajustará para tema escuro se o usuário tiver preferência no sistema.

---

## 9️⃣ PWA (Progressive Web App)

### Tornar um App Instalável

**Passo 1**: Crie `manifest.json` na pasta raiz:

```json
{
  "name": "Diagnóstico Financeiro Personalizado",
  "short_name": "Diagnóstico",
  "description": "Diagnóstico financeiro especializado para mulheres",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#490000",
  "orientation": "portrait-primary",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

**Passo 2**: Link no `index.html`:

```html
<link rel="manifest" href="/manifest.json">
<meta name="theme-color" content="#490000">
```

**Passo 3**: Crie Service Worker (`service-worker.js`):

```javascript
const CACHE_NAME = 'diagnostico-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/styles.css',
  '/script.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(urlsToCache);
    })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
```

**Passo 4**: Registre no `index.html` (antes de `</body>`):

```html
<script>
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/service-worker.js');
  }
</script>
```

Agora o site pode ser instalado como app no celular!

---

## 🔟 Drift (Chat com IA)

### Setup

**Passo 1**: Cadastre-se em https://www.drift.com

**Passo 2**: Obtenha o código de embed

**Passo 3**: Adicione no `index.html` (antes de `</body>`):

```html
<script>
  "use strict";
  !function() {
    var t = window.driftt = window.drift = window.drift || [];
    if (!t.init) {
      if (t.invoked) return void (window.console && console.error && console.error("Drift snippet included twice."));
      t.invoked = !0, t.methods = [ "identify", "config", "track", "reset", "debug", "show", "ping", "page", "hide", "off", "on" ], t.factory = function(e) {
        return function() {
          var n = Array.prototype.slice.call(arguments);
          return n.unshift(e), t.push(n), t;
        };
      }, t.methods.forEach(function(e) {
        t[e] = t.factory(e);
      }), t.load = function(e) {
        var n = document.createElement("script");
        n.type = "text/javascript", n.async = !0, n.src = "https://js.driftt.com/include/" + e + ".js";
        var o = document.getElementsByTagName("script")[0];
        o.parentNode.insertBefore(n, o);
      };
    }
  }();
  drift.SNIPPET_VERSION = '0.3.1';
  drift.load('SEU_EMBED_ID'); // Substituir
</script>
```

---

## 🎯 Tabela de Integrações Recomendadas

| Funcionalidade | Serviço | Custo | Dificuldade | Impacto |
|---|---|---|---|---|
| Analytics | Google Analytics | Grátis | Fácil | Alto |
| Email | EmailJS | Grátis (100/mês) | Médio | Médio |
| Agendamento | Calendly | $12-20/mês | Fácil | Alto |
| Chat | Intercom | $39/mês | Médio | Médio |
| Database | Firebase | Grátis | Médio | Alto |
| Email Marketing | Mailchimp | Grátis | Médio | Médio |
| Automação | Zapier | $20/mês | Médio | Muito Alto |
| Tema Escuro | Nativa | Grátis | Fácil | Baixo |
| App Mobile | PWA | Grátis | Difícil | Alto |
| Chat IA | Drift | $500/mês | Fácil | Médio |

---

## 📝 Checklist de Integração

### Essencial (Recomendado)
- [ ] Google Analytics
- [ ] Calendly para agendamento
- [ ] Firebase para salvar dados

### Importante (Se crescer)
- [ ] EmailJS para enviar diagnóstico
- [ ] Mailchimp para email marketing
- [ ] Zapier para automação

### Opcional (Nice to Have)
- [ ] Intercom para chat
- [ ] PWA para app mobile
- [ ] Dark Mode
- [ ] Drift para chat com IA

---

**Próximas integrações a considerar**:  
1. CRM (Pipedrive, Hubspot)
2. Landing pages (Unbounce, Instapage)
3. Payment (Stripe para cursos/consultorias)
4. Video (YouTube embed para testimonials)

Boa sorte com as integrações! 🚀
