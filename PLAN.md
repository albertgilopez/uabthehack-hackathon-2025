# Plan: Mobile-First Responsive Improvements

## Resumen de Problemas Detectados

### 1. CRITICO: HistoryView.vue - Timeline Roto en Mobile
**Ubicacion:** `src/views/HistoryView.vue` lineas 56-94
**Problema:** El timeline usa `w-1/2` (50%) fijo que se rompe completamente en pantallas pequenas
```html
<div class="flex items-center mb-12">
  <div class="w-1/2 pr-8 text-right">...</div>
  <div class="w-4 h-4 bg-primary rounded-full z-10 relative"></div>
  <div class="w-1/2 pl-8">...</div>
</div>
```
**Solucion:** Cambiar a layout vertical en mobile, horizontal en desktop

### 2. ALTO: CompanyBox.vue - Tamanos Fijos
**Ubicacion:** `src/components/CompanyBox.vue` lineas 14-18
**Problema:** Usa anchos fijos en pixeles que desbordan en mobile
```javascript
small: 'w-[250px] h-[100px]',
medium: 'w-[300px] h-[120px]',
large: 'w-[350px] h-[140px]'
```
**Solucion:** Usar tamanos responsivos con breakpoints

### 3. MEDIO: MainFooter.vue - Grid sin Default Mobile
**Ubicacion:** `src/components/MainFooter.vue` linea 27
**Problema:** Falta `grid-cols-1` para mobile
```html
<div class="... grid gap-8 md:grid-cols-4">
```
**Solucion:** Anadir `grid-cols-1 sm:grid-cols-2` antes de `md:grid-cols-4`

### 4. BAJO: HomeView.vue - FAQ min-width
**Ubicacion:** `src/views/HomeView.vue` lineas 279, 287, 295
**Problema:** `min-w-[300px]` puede causar scroll horizontal
**Solucion:** Usar grid responsive en lugar de flex con min-width

---

## Plan de Implementacion

### Fase 1: Timeline Mobile (HistoryView.vue)
- Convertir timeline a vertical en mobile
- Usar `flex-col` base con `md:flex-row`
- Centrar la linea del timeline
- Ajustar padding para mobile

### Fase 2: Sponsor Boxes (CompanyBox.vue)
- Cambiar a tamanos responsivos
- small: `w-[140px] sm:w-[180px] md:w-[250px]`
- medium: `w-[160px] sm:w-[220px] md:w-[300px]`
- large: `w-[180px] sm:w-[260px] md:w-[350px]`

### Fase 3: Footer Grid (MainFooter.vue)
- Anadir `grid-cols-1 sm:grid-cols-2 md:grid-cols-4`
- Centrar contenido en mobile

### Fase 4: FAQ Section (HomeView.vue)
- Cambiar de flex con min-width a grid responsive
- Usar `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`

---

## Archivos a Modificar

| Archivo | Prioridad | Cambios |
|---------|-----------|---------|
| `src/views/HistoryView.vue` | Critico | Timeline responsive |
| `src/components/CompanyBox.vue` | Alto | Tamanos responsive |
| `src/components/MainFooter.vue` | Medio | Grid cols default |
| `src/views/HomeView.vue` | Bajo | FAQ grid |

---

## Verificacion

Despues de cada cambio:
1. Verificar en viewport 375px (iPhone SE)
2. Verificar en viewport 768px (iPad)
3. Verificar en viewport 1024px+ (Desktop)
4. Ejecutar `npm run build` para confirmar
