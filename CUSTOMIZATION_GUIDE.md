# 🎨 Guia de Customização - Design Editorial

## Como Personalizar o Design

### 1. Mudar Cores Principais

No início de `styles.css`, modifique as variáveis:

```css
:root {
  --color-primary: #490000;      /* Cor principal (era burgundy) */
  --color-primary-dark: #2d0000;  /* Hover escuro */
  --color-bg: #faf9f7;            /* Background neutro */
  --color-accent: #25D366;        /* Accent (WhatsApp) */
}
```

**Exemplo**: Para tema mais frio:
```css
--color-primary: #003366;        /* Navy */
--color-primary-dark: #001a33;   /* Navy escuro */
--color-bg: #f5f7fa;             /* Azul muito claro */
--color-accent: #0066cc;         /* Azul accent */
```

---

### 2. Ajustar Tipografia

#### Mudar Fonte de Títulos
```css
h1, h2, h3, h4, h5, h6 {
  font-family: 'Playfair Display', serif; /* Altere aqui */
  font-weight: 700;
}
```

**Alternativas elegantes**:
- `'Crimson Text'` (clássico)
- `'Lora'` (moderno + elegante)
- `'Abril Fatface'` (bold + editorial)

#### Mudar Fonte de Corpo
```css
body {
  font-family: 'Manrope', sans-serif; /* Altere aqui */
}
```

**Alternativas modernas**:
- `'Inter'` (muito legível)
- `'Sora'` (minimalista)
- `'Work Sans'` (humanista)

---

### 3. Customizar Spacing

Modifique a escala de espaçamento:

```css
:root {
  --spacing-lg: 24px;   /* Reduz de 24 para 20 = mais compacto */
  --spacing-xl: 32px;   /* Reduz de 32 para 28 = menos ar */
  --spacing-2xl: 48px;  /* Aumenta de 48 para 56 = mais ar */
}
```

---

### 4. Ajustar Velocidade de Animações

```css
:root {
  --transition-fast: 150ms;   /* Mais rápido */
  --transition-base: 250ms;   /* Normal */
  --transition-slow: 600ms;   /* Mais lento */
}
```

---

### 5. Mudar Efeitos de Hover

#### Buttons
```css
.btn-primary:hover {
  transform: translateY(-2px);  /* Mude para -4px para efeito maior */
  box-shadow: var(--shadow-lg); /* Aumente para --shadow-xl */
}
```

#### Cards
```css
.method-card:hover {
  transform: translateY(-8px);  /* Aumenta o lift effect */
  box-shadow: var(--shadow-xl); /* Sombra maior */
}
```

---

### 6. Customizar Border Radius

```css
:root {
  --radius-sm: 2px;   /* Mude para 0 para design mais angular */
  --radius-md: 4px;   /* Mude para 8px para mais arredondado */
  --radius-lg: 8px;   /* Mude para 12px para muito arredondado */
}
```

---

### 7. Controlar Revelar ao Scroll

#### Desabilitar Reveal (se não quiser)
```javascript
// Em script.js, comente a função:
// initRevealOnScroll();
```

#### Alterar Threshold de Visibility
```javascript
const observerOptions = {
  threshold: 0.25,  // Mude de 0.1 para 0.25 (mais elementos vistos antes de revelar)
  rootMargin: '0px 0px -50px 0px'
};
```

#### Mudar Animação de Entrada
```javascript
// Mudar de slideInUp para fadeIn:
entry.target.style.animation = 'fadeIn 300ms ease-out forwards';
```

---

### 8. Customizar Formulários

#### Input Focus State
```css
.form-group input:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(73, 0, 0, 0.05);  /* Aumente para 0.1 para mais visível */
}
```

#### Checkbox Size
```css
.checkbox-label input[type="checkbox"] {
  width: 20px;   /* Aumenta de 18px */
  height: 20px;  /* Aumenta de 18px */
}
```

---

### 9. Exemplo: Criar Tema Novo

#### Tema "Tech Modern"
```css
:root {
  --color-primary: #1f2937;        /* Cinza escuro */
  --color-primary-dark: #111827;   /* Cinza muito escuro */
  --color-primary-light: #374151;  /* Cinza claro */
  --color-accent: #06b6d4;         /* Cyan */
  --color-bg: #f8fafc;             /* Azul muito claro */
  --color-bg-light: #ffffff;       /* Branco */
  --color-text: #1e293b;           /* Cinza escuro */
  --color-text-light: #64748b;     /* Cinza médio */
  --color-border: #e2e8f0;         /* Cinza claro */
  
  --font-serif: 'Inter', sans-serif;      /* Sem serif para tech */
  --font-sans: 'IBM Plex Mono', monospace; /* Monospace para tech feel */
  
  --radius-md: 8px;  /* Mais arredondado para moderno */
}
```

---

### 10. Exemplo: Criar Tema "Luxo Escuro"

#### Tema "Dark Luxury"
```css
:root {
  --color-primary: #d4af37;        /* Dourado */
  --color-primary-dark: #b8860b;   /* Dourado escuro */
  --color-primary-light: #ffd700;  /* Dourado claro */
  --color-accent: #00d4ff;         /* Ciano accent */
  --color-bg: #0f1419;             /* Preto profundo */
  --color-bg-light: #1a1f2e;       /* Cinza escuro */
  --color-text: #f5f5f5;           /* Branco quebrado */
  --color-text-light: #b0b0b0;     /* Cinza claro */
  --color-border: #2a3f5f;         /* Azul escuro */
}
```

---

## 📊 Exemplo Completo: Customizar Para Tema Minimalista Preto

```css
/* styles.css - Top */
:root {
  /* Paleta minimalista */
  --color-primary: #000000;
  --color-primary-dark: #1a1a1a;
  --color-primary-light: #333333;
  --color-accent: #ffffff;
  --color-bg: #ffffff;
  --color-bg-light: #f5f5f5;
  --color-text: #000000;
  --color-text-light: #666666;
  --color-border: #e0e0e0;
  
  /* Tipografia minimalista */
  --font-serif: 'Helvetica Neue', sans-serif;
  --font-sans: 'Helvetica Neue', sans-serif;
  
  /* Spacing mais compacto */
  --spacing-lg: 20px;
  --spacing-xl: 28px;
  --spacing-2xl: 40px;
  --spacing-3xl: 56px;
  --spacing-4xl: 72px;
  
  /* Radius muito suave */
  --radius-md: 2px;
  --radius-lg: 4px;
  
  /* Transições mais rápidas */
  --transition-base: 200ms;
  --transition-slow: 400ms;
}
```

---

## 🎬 Remover Animações Completamente

Se preferir um site estático sem animações:

```css
/* Em styles.css, adicione no topo: */
* {
  animation: none !important;
  transition: none !important;
}
```

---

## 🌈 Paletas de Cores Inspiradas

### Paleta Emerald (Luxury Nature)
```
Primary: #047857
Dark: #065f46
Light: #10b981
Accent: #e0e7ff
BG: #f0fdf4
```

### Paleta Slate (Modern Professional)
```
Primary: #334155
Dark: #1e293b
Light: #64748b
Accent: #0ea5e9
BG: #f1f5f9
```

### Paleta Rose (Romantic)
```
Primary: #be123c
Dark: #831843
Light: #f43f5e
Accent: #ec4899
BG: #fff1f5
```

---

## ⚡ Performance Tips

1. **Reduzir animações para mobile**:
```css
@media (max-width: 480px) {
  --transition-base: 150ms;
  --transition-slow: 300ms;
}
```

2. **Usar `will-change` strategicamente**:
```css
.btn-primary {
  will-change: transform, box-shadow;
}
```

3. **Lazy load images** (se adicionar):
```html
<img loading="lazy" src="image.jpg" alt="descrição">
```

---

## 🔧 Troubleshooting

### Animações muito rápidas?
Aumente `--transition-base` de 300ms para 400ms+

### Animações muito lentas?
Diminua `--transition-base` de 300ms para 200ms-

### Cores parecem erradas?
Verifique o suporte a `accent-color` no navegador (não funciona em IE11)

### Elementos não revelam ao scroll?
Verifique se têm classe `reveal` e se `initRevealOnScroll()` foi chamada

---

## 📚 Referências Úteis

- [Google Fonts](https://fonts.google.com)
- [Color Palette Generator](https://coolors.co)
- [CSS Animations](https://developer.mozilla.org/en-US/docs/Web/CSS/animation)
- [Intersection Observer API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)

---

**Divirta-se customizando! 🎨**
