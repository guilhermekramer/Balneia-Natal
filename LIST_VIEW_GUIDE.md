# 📋 List View Guide - Sidebar Layout

## Visual Layout

```
┌─────────────────────────────────────────────────────────────────┐
│                    Top Bar (Stats + Position)                   │
│  🟢 Próprias: 12  🔴 Impróprias: 3  🟡 Sem Dados: 2            │
│                                              Praia 1 de 17       │
├──────────────────────┬──────────────────────────────────────────┤
│                      │                                          │
│   🏖️ Praias Mon.    │         Selected Beach Card              │
│   ┌──────────────┐  │    ┌──────────────────────────────┐      │
│   │ Ponta Negra  │◄─┼────┤  Ponta Negra                 │      │
│   │ Natal        │  │    │  Natal • RN                  │      │
│   │ 🟢 PRÓPRIA   │  │    │  📏 0.5 km do totem          │      │
│   │ Mais Próxima │  │    │                              │      │
│   └──────────────┘  │    │  📊 Condição Atual           │      │
│   ┌──────────────┐  │    │  [Status Card]               │      │
│   │ Areia Preta  │  │    │                              │      │
│   │ Natal        │  │    │  📍 Informações da Praia     │      │
│   │ 🟢 PRÓPRIA   │  │    │  Município: Natal            │      │
│   │ 2.3 km       │  │    │  Ponto: ...                  │      │
│   └──────────────┘  │    │  Coordenadas: ...            │      │
│   ┌──────────────┐  │    │                              │      │
│   │ Redinha      │  │    │  📅 Ver Histórico (15)       │      │
│   │ Natal        │  │    │                              │      │
│   │ 🔴 IMPRÓPRIA │  │    │  ℹ️ Sobre a Balneabilidade   │      │
│   │ 3.1 km       │  │    │  [Info text...]              │      │
│   └──────────────┘  │    └──────────────────────────────┘      │
│   ...scrollable...  │                                          │
│                      │                                          │
└──────────────────────┴──────────────────────────────────────────┘
     Sidebar (350px)              Main Card (flexible)
```

## Features

### Sidebar (Left - 350px)

#### Header
- **Icon**: 🏖️
- **Title**: "Praias Monitoradas"
- **Styling**: Gradient blue background

#### Beach List Items
Each beach item shows:

1. **Name** (bold, truncated if too long)
2. **Badge**:
   - "Mais Próxima" (blue) for closest beach
   - Distance in km for others
3. **Municipality** (smaller text)
4. **Status** with colored dot:
   - 🟢 Green dot + "PRÓPRIA"
   - 🔴 Red dot + "IMPRÓPRIA"
   - 🟡 Yellow dot + "Sem dados"

#### Selection Highlighting
- **Selected beach**: Light blue background + blue border
- **Unselected**: White background + gray border
- **Hover**: Gray background + slide animation

#### Scrolling
- Sidebar is scrollable to view all beaches
- Smooth scroll behavior

### Main Card (Right - Flexible Width)

**UNCHANGED** - Keeps the existing beautiful design:

1. **Beach Header**
   - Beach name
   - Location info
   - Distance badge
   - "Mais Próxima" badge (if first)

2. **Status Card Section**
   - Current condition (PRÓPRIA/IMPRÓPRIA)
   - Analysis date
   - Coliform levels
   - CONAMA limits

3. **Beach Information**
   - Municipality
   - Monitoring point
   - Location
   - Coordinates

4. **History Button**
   - View analysis history
   - Shows count

5. **About Section**
   - Information about balneabilidade

## How to Use

### Selecting a Beach
1. **Click** any beach in the sidebar list
2. **Or use ↑↓ arrow keys** to navigate
3. Main card updates instantly

### Visual Feedback
- **Blue highlight** shows currently selected beach
- **Hover effect** shows which beach you're about to select
- **Slide animation** on hover for better UX

### Mobile/Tablet
- **Desktop (>1024px)**: Side-by-side layout
- **Tablet (768-1024px)**: Sidebar becomes shorter, still visible
- **Mobile (<768px)**: Stacks vertically

## Keyboard Shortcuts

- **↑ (Arrow Up)**: Select previous beach
- **↓ (Arrow Down)**: Select next beach

## What Changed from v2.0

### Before (v2.0)
- Single beach card
- Previous/Next buttons for navigation
- One beach visible at a time

### Now (v2.1)
- ✅ **All beaches visible** in sidebar
- ✅ **Direct selection** - click any beach
- ✅ **Better overview** - see all statuses at once
- ✅ **Faster navigation** - no need to click Next multiple times
- ✅ **Main card design preserved** - exactly as before

## Tips

1. **Closest beach auto-selected**: App opens with closest beach shown
2. **Quick scanning**: Sidebar lets you quickly see all beach conditions
3. **Color coding**: Green/red/yellow dots help identify status at a glance
4. **Search by distance**: Beaches sorted by distance (closest first)
5. **Responsive**: Works great on all screen sizes

---

**Enjoy the enhanced beach monitoring experience!** 🏖️
