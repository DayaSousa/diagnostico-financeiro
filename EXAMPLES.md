# 📖 Exemplos de Uso - Design Editorial

## Quick Start

### 1. Iniciar o Projeto
```bash
# Opção 1: Python HTTP Server
cd "caminho/do/projeto"
python -m http.server 8000
# Acesse: http://localhost:8000

# Opção 2: Live Server (VS Code)
# Right-click index.html → Open with Live Server
```

---

## CSS Customization Examples

### Exemplo 1: Mudar para Tema Dark

```css
/* Em styles.css, mude o :root */
:root {
  --color-primary: #ffffff;
  --color-primary-dark: #e0e0e0;
  --color-primary-light: #f5f5f5;
  --color-accent: #1976d2;
  --color-bg: #121212;
  --color-bg-light: #1e1e1e;
  --color-text: #ffffff;
  --color-text-light: #b0bec5;
  --color-border: #2a2a2a;
  --color-border-light: #333333;
}
```

### Exemplo 2: Aumentar Spacing (Mais Ar)

```css
:root {
  --spacing-lg: 32px;    /* era 24px */
  --spacing-xl: 48px;    /* era 32px */
  --spacing-2xl: 64px;   /* era 48px */
  --spacing-3xl: 80px;   /* era 64px */
  --spacing-4xl: 96px;   /* era 80px */
}
```

### Exemplo 3: Mudar Tipografia para Tech

```css
:root {
  --font-serif: 'IBM Plex Mono', monospace;
  --font-sans: 'Space Mono', monospace;
}

/* Depois ir ao Google Fonts e importar */
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600;700&family=Space+Mono:wght@400;700&display=swap');
```

### Exemplo 4: Fazer Animações Mais Rápidas

```css
:root {
  --transition-fast: 100ms;   /* era 200ms */
  --transition-base: 150ms;   /* era 300ms */
  --transition-slow: 300ms;   /* era 500ms */
}
```

### Exemplo 5: Aumentar Border Radius (Mais Suave)

```css
:root {
  --radius-sm: 4px;   /* era 2px */
  --radius-md: 8px;   /* era 4px */
  --radius-lg: 16px;  /* era 8px */
}
```

---

## JavaScript Customization Examples

### Exemplo 1: Desabilitar Reveal on Scroll

```javascript
/* Em script.js, em DOMContentLoaded, comente: */
// initRevealOnScroll();  // Comentado = sem reveal

// Resultado: Elementos aparecem imediatamente
```

### Exemplo 2: Alterar Velocidade de Reveal

```javascript
/* Em script.js, na função initRevealOnScroll: */
const observerOptions = {
  threshold: 0.25,  // Mude de 0.1 para 0.25
  rootMargin: '0px 0px -100px 0px'  // Mude de -50px para -100px
};

// threshold 0.25 = precisa de 25% visível (não 10%)
// rootMargin -100px = começa mais cedo
```

### Exemplo 3: Mudar Animação de Entrada

```javascript
/* Em script.js, substitua em initRevealOnScroll: */
// De:
entry.target.classList.add('visible');

// Para (sem delay):
entry.target.style.animation = 'slideInUp 300ms ease-out forwards';

// Ou para fade simples:
entry.target.style.animation = 'fadeIn 300ms ease-out forwards';
```

### Exemplo 4: Adicionar Log de Eventos

```javascript
/* Adicione no final de script.js: */
// Debug: Log quando páginas mudam
function goToPage(pageId) {
  console.log(`Navegando para: ${pageId}`);
  // ... resto do código
}

// Debug: Log quando elementos são revelados
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      console.log(`Revealing: ${entry.target.className}`);
    }
  });
});
```

### Exemplo 5: Adicionar Som ao Hover de Botões

```javascript
/* Adicione em DOMContentLoaded: */
const buttons = document.querySelectorAll('.btn-primary, .cta-button');
buttons.forEach(btn => {
  btn.addEventListener('mouseenter', () => {
    const audio = new Audio('data:audio/wav;base64,...');
    audio.play().catch(e => console.log('Audio not allowed'));
  });
});
```

---

## HTML Customization Examples

### Exemplo 1: Adicionar Classe Reveal a Novo Elemento

```html
<!-- Antes (sem animação): -->
<div class="final-cta-section">

<!-- Depois (com reveal): -->
<div class="final-cta-section reveal">
```

### Exemplo 2: Mudar Cor de Diagnóstico Específico

```html
<!-- Em index.html, procure: -->
<h3 style="color: ${diagnostic.cor}; margin-top: 0;">

<!-- Para mudar para cor fixa: -->
<h3 style="color: #490000; margin-top: 0;">
```

### Exemplo 3: Adicionar Image Hero

```html
<!-- Antes (só texto): -->
<header class="hero-header">
  <div class="hero-content">
    <h1>Diagnóstico Financeiro Personalizado</h1>

<!-- Depois (com imagem background): -->
<header class="hero-header" style="background-image: url('image.jpg'); background-size: cover; background-position: center;">
  <div class="hero-content">
    <h1>Diagnóstico Financeiro Personalizado</h1>
```

### Exemplo 4: Adicionar Google Analytics

```html
<!-- Adicione antes de </head>: -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

---

## Combinações de Customização

### Tema Corporativo Profissional
```css
:root {
  --color-primary: #003366;        /* Navy */
  --color-accent: #ff6600;         /* Orange */
  --color-bg: #f9f9f9;             /* Cinza muito claro */
  --font-serif: 'Lora', serif;
  --font-sans: 'Open Sans', sans-serif;
  --spacing-lg: 28px;              /* Mais compacto */
  --radius-md: 6px;                /* Mais arredondado */
}
```

### Tema Startup Moderno
```css
:root {
  --color-primary: #6366f1;        /* Indigo */
  --color-accent: #ec4899;         /* Pink */
  --color-bg: #f8fafc;             /* Azul muito claro */
  --font-serif: 'Inter', sans-serif;  /* Sem serif */
  --font-sans: 'Inter', sans-serif;
  --transition-base: 150ms;        /* Mais rápido */
  --radius-md: 12px;               /* Muito arredondado */
}
```

### Tema Luxo Gold
```css
:root {
  --color-primary: #d4af37;        /* Gold */
  --color-primary-dark: #b8860b;
  --color-accent: #000000;         /* Black */
  --color-bg: #fefef8;             /* Creme */
  --font-serif: 'Playfair Display', serif;
  --font-sans: 'Montserrat', sans-serif;
  --spacing-xl: 40px;              /* Mais espaço */
  --shadow-lg: 0 20px 40px rgba(0, 0, 0, 0.15);
}
```

### Tema Minimalista Preto
```css
:root {
  --color-primary: #000000;
  --color-primary-dark: #1a1a1a;
  --color-accent: #ffffff;
  --color-bg: #ffffff;
  --color-bg-light: #f5f5f5;
  --color-text: #000000;
  --color-border: #e0e0e0;
  --font-serif: 'Helvetica', sans-serif;
  --font-sans: 'Helvetica', sans-serif;
  --radius-md: 0px;                /* Angular */
}
```

---

## Troubleshooting

### Problema: Animações não aparecem
**Solução**:
```javascript
// Em script.js, verifique:
// 1. initRevealOnScroll() foi chamada?
// 2. Elementos têm classe "reveal"?
console.log(document.querySelectorAll('.reveal').length); // Deve ser > 0
```

### Problema: Cores não mudam
**Solução**:
```css
/* Verifique se está em :root no topo de styles.css */
:root {
  --color-primary: #seu-color;
}

/* E que está sendo usada */
.btn-primary {
  background: var(--color-primary); /* Deve usar var() */
}
```

### Problema: Fonte não carrega
**Solução**:
```css
/* Verifique @import no topo de styles.css */
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700&display=swap');

/* Se não funcionar, adicione fallback */
h1, h2, h3, h4 {
  font-family: 'Playfair Display', Georgia, serif;
}
```

### Problema: Mobile looks ruim
**Solução**: Verifique breakpoints em styles.css
```css
@media (max-width: 480px) {
  :root {
    --spacing-lg: 16px; /* Reduza aqui */
  }
}
```

---

## Performance Tips

### 1. Lazy Load de Imagens
```html
<img loading="lazy" src="image.jpg" alt="descrição">
```

### 2. Usar will-change Estrategicamente
```css
.btn-primary {
  will-change: transform, box-shadow;
}
```

### 3. Desabilitar Animações em Mobile
```css
@media (max-width: 480px) {
  * {
    animation-duration: 0.01ms !important;
  }
}
```

### 4. Minificar CSS e JS
```bash
# Usar ferramentas como:
# - CSS Nano (CSS)
# - Terser (JavaScript)
```

---

## Deploy

### Netlify
1. Push para GitHub
2. Connect Netlify
3. Auto deploy

### Vercel
1. `vercel login`
2. `vercel`
3. Pronto!

### GitHub Pages
1. Push para gh-pages branch
2. Ativa em Settings
3. Live em `username.github.io/repo`

---

## Referências Úteis

- [Google Fonts](https://fonts.google.com)
- [Coolors.co](https://coolors.co) - Paletas de cor
- [CSS-Tricks](https://css-tricks.com) - Tutoriais CSS
- [MDN Web Docs](https://developer.mozilla.org) - Documentação
- [Can I Use](https://caniuse.com) - Suporte de browsers

---

**Pronto para customizar! 🎨**
