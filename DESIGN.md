# UBIDS Counselling Portal - Design Documentation

## Design System

### Color Palette

#### Primary Colors
```css
--ubids-blue: #0369a1        /* Trust, Professionalism */
--ubids-green: #059669       /* Growth, Wellness */
--ubids-light-blue: #e0f2fe  /* Calm Backgrounds */
--ubids-light-green: #d1fae5 /* Success States */
```

#### Semantic Colors
```css
--background: #f8fafb        /* Page background */
--foreground: #1a1f2e        /* Primary text (high contrast) */
--card: #ffffff              /* Card/surface color */
--muted: #e0f2fe            /* Muted backgrounds */
--muted-foreground: #475569  /* Secondary text */
--border: #cbd5e1           /* Borders and dividers */
--destructive: #dc2626      /* Errors and warnings */
```

#### Status Indicators
```css
--online: #10b981           /* Online/connected state */
--offline: #ef4444          /* Offline/disconnected state */
```

### Typography

#### Font Sizes
- Base: 16px (1rem)
- Small: 14px (0.875rem)
- Extra Small: 12px (0.75rem)
- Large: 18px (1.125rem)
- Extra Large: 20px (1.25rem)
- 2XL: 24px (1.5rem)

#### Font Weights
- Normal: 400
- Medium: 500 (headings, labels, buttons)
- Semibold: 600 (emphasis)
- Bold: 700 (strong emphasis)

#### Line Heights
- Tight: 1.25 (headings)
- Normal: 1.5 (body text)
- Relaxed: 1.75 (large text blocks)

### Spacing Scale

Based on 4px (0.25rem) increments:
- xs: 4px (0.25rem)
- sm: 8px (0.5rem)
- md: 12px (0.75rem)
- base: 16px (1rem)
- lg: 20px (1.25rem)
- xl: 24px (1.5rem)
- 2xl: 32px (2rem)
- 3xl: 48px (3rem)

### Border Radius
- sm: 4px
- md: 6px
- lg: 8px
- xl: 12px
- full: 9999px (circles)

### Shadows
- sm: 0 1px 2px rgba(0, 0, 0, 0.05)
- md: 0 4px 6px rgba(0, 0, 0, 0.07)
- lg: 0 10px 15px rgba(0, 0, 0, 0.1)

## Component Specifications

### Header (Top Navigation)
- **Height**: 64px (4rem)
- **Padding**: 16px (1rem)
- **Background**: Primary blue (#0369a1)
- **Text Color**: White
- **Elements**:
  - Logo: 40px circle with "U" initial
  - Title: Semibold, 18px
  - Online indicator: WiFi icon + text
  - Profile avatar: 36px circle

### Buttons

#### Primary Button
- **Height**: 56px (3.5rem) for main CTAs
- **Height**: 44px (2.75rem) for secondary actions
- **Border Radius**: 8px
- **Background**: Secondary green (#059669)
- **Hover**: 90% opacity
- **Text**: White, medium weight
- **Padding**: 16px horizontal

#### Outline Button
- **Height**: 44px
- **Border**: 1px solid border color
- **Background**: Transparent
- **Text**: Foreground color
- **Hover**: Muted background

### Cards
- **Padding**: 16px (1rem) on mobile, 24px (1.5rem) on tablet+
- **Border Radius**: 8px
- **Border**: 1px solid border color
- **Shadow**: Small shadow (0 1px 2px)
- **Background**: White

### Input Fields
- **Height**: 48px (3rem)
- **Border Radius**: 6px
- **Border**: 1px solid border color
- **Padding**: 12px horizontal
- **Focus State**: 3px ring in primary color at 50% opacity
- **Font Size**: 16px (prevents zoom on iOS)

### Calendar
- **Grid**: 7 columns (days of week)
- **Cell Size**: ~40px square (touch-friendly)
- **Today**: Primary blue background
- **Booked Dates**: Light green background
- **Hover**: Muted background

## Accessibility Standards

### WCAG 2.1 Level AA Compliance

#### Color Contrast
- **Normal Text**: Minimum 4.5:1 ratio
  - Foreground (#1a1f2e) on Background (#f8fafb): 12.8:1 ✓
  - Primary blue text on white: 5.2:1 ✓
  
- **Large Text**: Minimum 3:1 ratio
  - All heading combinations exceed 7:1 ✓

#### Touch Targets
- **Minimum Size**: 44x44px (Apple HIG)
- **Preferred Size**: 48x48px (Material Design)
- **Spacing**: 8px minimum between targets

#### Focus States
- **Visible Focus**: 3px ring at 50% opacity
- **Color**: Primary blue (#0369a1)
- **Never removed**: Focus indicators always visible

#### Screen Reader Support
- **Semantic HTML**: Proper heading hierarchy (h1 → h2 → h3)
- **ARIA Labels**: All interactive elements labeled
- **Alt Text**: All images have descriptive alt text
- **Form Labels**: All inputs have associated labels

## Mobile-First Breakpoints

```css
/* Mobile: 320px - 639px (default) */
/* Tablet: 640px - 1023px */
@media (min-width: 640px) { }

/* Desktop: 1024px+ */
@media (min-width: 1024px) { }
```

### Mobile Optimizations (320px - 639px)
- Single column layouts
- Full-width cards and buttons
- Bottom navigation (64px height)
- Large touch targets (48px minimum)
- Sticky headers
- Collapsible sections for content density

### Tablet Adaptations (640px - 1023px)
- Two-column layouts where appropriate
- Increased padding (24px instead of 16px)
- Side navigation option
- Larger calendar cells (56px)

### Desktop Enhancements (1024px+)
- Maximum width constraint (768px centered)
- Three-column layouts for counsellor portal
- Hover states for interactive elements
- Sidebar for navigation

## Animation & Transitions

### Durations
- **Fast**: 150ms (button hovers, tooltips)
- **Normal**: 300ms (page transitions, modals)
- **Slow**: 500ms (complex animations)

### Easing Functions
- **Default**: cubic-bezier(0.4, 0, 0.2, 1)
- **Ease-in**: cubic-bezier(0.4, 0, 1, 1)
- **Ease-out**: cubic-bezier(0, 0, 0.2, 1)

### Animated Elements
- Button states: 150ms all
- Card hovers: 200ms transform
- Modal appearance: 300ms opacity + scale
- Page transitions: 300ms slide

## Offline Behavior

### Visual Indicators
- **WiFi Icon**: Red when offline, green when online
- **Toast Notification**: "You're offline. Changes will sync when online."
- **Background Color**: Subtle amber tint on forms when offline

### Data Persistence
- **LocalStorage**: Form data, draft appointments
- **IndexedDB**: Appointment history, user preferences
- **Service Worker**: Cache static assets and API responses

### Sync Strategy
- **Background Sync API**: Queue actions when offline
- **Visual Feedback**: Loading states during sync
- **Conflict Resolution**: Last-write-wins with timestamp

## Privacy Considerations

### Notification Language
❌ **Avoid**: "Counselling Appointment", "Mental Health Session", "Personal Problem"
✅ **Use**: "Session Reminder", "Appointment Confirmation", "Wellness Center"

### Data Minimization
- Only collect essential information
- No third-party analytics without consent
- Session descriptions encrypted at rest
- Automatic data deletion after 2 years

### UI Privacy Features
- Generic notification previews
- Privacy mode toggle (blur sensitive info)
- Incognito calendar export
- Anonymous referral codes

## Performance Targets

### Core Web Vitals
- **LCP (Largest Contentful Paint)**: < 2.5s
- **FID (First Input Delay)**: < 100ms
- **CLS (Cumulative Layout Shift)**: < 0.1

### Bundle Size
- **Initial JS**: < 100KB gzipped
- **Initial CSS**: < 20KB gzipped
- **Images**: WebP format, lazy loaded
- **Fonts**: System fonts preferred

### Network Resilience
- **Works on 2G**: Basic functionality
- **Optimized for 3G**: Full experience
- **Offline-first**: Core features work offline
- **Data usage**: < 500KB per session

## Localization Readiness

### Text Directionality
- LTR (Left-to-Right) default
- RTL (Right-to-Left) support planned
- Bidirectional text handling

### Cultural Adaptations
- **Ghana Context**: 
  - Mobile money integration consideration
  - Local holidays in calendar
  - Ghana phone number formats
  - Time zones (GMT)

### Language Support (Planned)
- English (primary)
- Twi (Akan)
- Dagaare
- Ewe

## Iconography

### Icon Library: Lucide React
- **Size**: 20px (1.25rem) default
- **Stroke Width**: 2px
- **Color**: Inherits from parent
- **Usage**: Semantic, not decorative

### Common Icons
- Calendar: Dates and appointments
- Clock: Time and duration
- User: Profile and identity
- Plus: Add/create actions
- ArrowRight: Next/continue
- ArrowLeft: Back/cancel
- Wifi/WifiOff: Connectivity status
- CheckCircle: Success states
- Shield: Privacy and security

## Future Design Considerations

### Dark Mode
- Currently: Light mode only
- Planned: System preference detection
- Colors: Adjust for WCAG compliance in dark theme

### Haptic Feedback
- Button taps: Light haptic
- Success actions: Success haptic
- Errors: Error haptic

### Adaptive Icons
- PWA: Custom app icons
- Splash screens: Branded loading
- Shortcuts: Quick actions

---

**Design Version**: 1.0  
**Last Updated**: June 3, 2026  
**Maintainer**: UBIDS Student Wellness Center
