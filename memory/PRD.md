# Champeta AfroFest - PRD

## Original Problem Statement
Landing page para el festival Champeta AfroFest en Cartagena, Colombia + 4 subpáginas adicionales. Single page con navegación por scroll y anchors + React Router para subpáginas. Enfoque en conversión (tickets y comunidad) con fuerte identidad cultural cartagenera.

## Brand Identity
- **Colores**: Verde (#00A651), Amarillo (#FFD700), Rojo (#ED1C24), Celeste del mar (#87CEEB)
- **Tipografía**: Titan One (headings), Space Grotesk (body)
- **Elementos visuales**: Disco de vinilo, parejas bailando, notas musicales, estrellas/sparkles
- **Instagram**: @champetaafrofest

## Site Architecture
```
/ (Landing Page)
├── Hero
├── Sobre el Festival
├── Lineup
├── Experiencias (preview)
├── Cultura (preview)
├── Tickets
├── Comunidad & Diáspora
├── Aliados
└── Footer

/festival - Historia del Festival
├── Estadísticas (500+ asistentes, 8 artistas)
├── Origen y misión
├── Ediciones anteriores (Timeline)
└── Galería de fotos

/champeta - ¿Qué es la Champeta?
├── Definición y origen
├── Los 4 pilares (Ritmo, Baile, Cultura, Sonido)
├── Línea del tiempo histórica
└── Leyendas de la champeta

/experiencias - Actividades del Festival
├── Música en vivo
├── Talleres de baile (4 tipos)
├── Gastronomía caribeña
├── Zona de comunidad
└── Programación del día

/comunidad - Nuestra Gente
├── Misión comunitaria
├── Fundadores, colaboradores, aliados
├── Sponsors grid
└── Testimonios
```

## What's Been Implemented (December 2024)

### MVP Complete v3.0
- ✅ Landing page completa con todas las secciones
- ✅ 4 subpáginas con React Router
- ✅ Header con navegación adaptada (anchors en landing, links en subpáginas)
- ✅ Layout compartido para subpáginas (SubpageLayout)
- ✅ Galería de fotos en /festival
- ✅ Timeline histórico en /champeta
- ✅ Talleres de baile y programación en /experiencias
- ✅ Testimonios y sponsors en /comunidad
- ✅ Mobile responsive completo
- ✅ Elementos decorativos SVG (vinilo, parejas bailando, sparkles)
- ✅ Identidad visual de Cartagena en todas las páginas

## User Personas
- **Amantes de la champeta**: Fans de música afro-caribeña
- **Comunidad costeña**: Colombianos residentes y diáspora
- **Turistas culturales**: Visitantes interesados en Cartagena
- **Potenciales aliados**: Marcas y sponsors

## Prioritized Backlog

### P0 - Crítico (si se necesita funcionalidad real)
- Integración de pagos (Stripe) para tickets
- Backend para formulario de comunidad
- CMS para gestión de contenido

### P1 - Alta prioridad
- Reemplazar fotos placeholder con fotos reales del evento Nov 2025
- Agregar logos reales de aliados/sponsors
- Countdown timer para próxima fecha

### P2 - Media prioridad
- Blog/noticias del festival
- Integración con Spotify
- Multi-idioma (español/inglés)

## Next Tasks
1. Agregar fotos reales del evento de noviembre 2025
2. Agregar logos reales de aliados/sponsors
3. Definir fecha exacta 2026 para actualizar
4. Agregar videos del evento anterior
