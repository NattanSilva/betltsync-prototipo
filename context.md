# Context - BeltSync Web

## Bibliotecas e Versões

### Core
- **Next.js**: ^16.2.6 (App Router, Turbopack)
- **React**: ^19.0.0
- **TypeScript**: ^5.7.0

> **Nota de Upgrade (v14 -> v16)**:
> - Node.js 20.9.0+ requerido
> - Fetch não cache por padrão (use `cache: 'force-cache'` se necessário)
> - `new Date()` e `Math.random()` devem usar `useEffect` para evitar erros de build
> - `cacheComponents: true` no next.config.js habilita Partial Prerendering
> - Middleware pode ser renomeado para `proxy.ts` (opcional)

### Styling
- **Tailwind CSS**: ^3.4.0 (mobile-first)
- **tailwindcss-animate**: ^1.0.7
- **clsx**: ^2.1.0
- **class-variance-authority**: ^0.7.0
- **tailwind-merge**: ^2.3.0

### UI/UX
- **next-themes**: ^0.3.0 (dark/light mode)
- **framer-motion**: ^11.0.0 (animações)
- **lucide-react**: ^0.400.0 (ícones)
- **date-fns**: ^3.6.0 (formatação de datas)

### Radix UI (componentes acessíveis)
- @radix-ui/react-slot
- @radix-ui/react-dialog
- @radix-ui/react-dropdown-menu
- @radix-ui/react-select
- @radix-ui/react-separator
- @radix-ui/react-tabs
- @radix-ui/react-popover
- @radix-ui/react-scroll-area

## Breakpoints (Mobile-First)

Padrão Tailwind CSS:
- **sm**: 640px (small)
- **md**: 768px (medium) - padrão para tablet
- **lg**: 1024px (large) - padrão para desktop
- **xl**: 1280px
- **2xl**: 1536px

## Abordagem Mobile-First

Todos os componentes devem ser desenvolvidos primeiro para mobile e depois estendidos para telas maiores usando prefixos de breakpoint (sm:, md:, lg:, etc.).

Exemplo:
```tsx
// Mobile first (padrão)
<div className="flex flex-col gap-4">

// Estender para tablet e desktop
<div className="flex flex-col sm:flex-row md:gap-6 lg:gap-8">
```

## Convenções de Componentes

### Estrutura de Arquivos
```
components/
├── ComponentName/
│   └── index.tsx
```

### Props
- Usar nomes com camelCase
- Extender props nativas quando apropriado (ex: `ButtonProps` extends `React.ButtonHTMLAttributes<HTMLButtonElement>`)
- Usar sufixo `Props` para interfaces de props

### Exports
-Sempre usar named exports
- Apenas páginas (pages) podem ter default exports

## Padrões de Responsividade

### Grid
- Mobile: `grid-cols-1` ou `grid-cols-2`
- Tablet: `sm:grid-cols-2` ou `sm:grid-cols-3`
- Desktop: `md:grid-cols-3` ou `lg:grid-cols-4`

### Spacing
- Mobile: padding menor (p-3, p-4)
- Desktop: padding maior (md:p-6, lg:p-8)

### Typography
- Mobile: textos menores
- Desktop: textos maiores com `md:`, `lg:` prefix

## Estado da Componente

- Todos os estados devem ter tipos explícitos
- Usar `useState<Type>(initialValue)` para estados tipados
- Evitar `any` sempre que possível