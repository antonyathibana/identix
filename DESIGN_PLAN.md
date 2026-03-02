# Identix Redesign Plan - 2026 Material Design 3

## Phase 1: Design System Foundation

### 1.1 Color Palette (Modern Premium)
```
Primary Colors:
- Primary: #4F46E5 (Indigo 600) → #6366F1 (Indigo 500)
- Primary Variant: #818CF8 (Indigo 400)
- Secondary: #8B5CF6 (Violet 500)
- Accent: #06B6D4 (Cyan 500)

Neutral Palette:
- Background Deep: #030712 (Gray 950)
- Background Surface: #0F172A (Slate 900)
- Background Card: #1E293B (Slate 800)
- Background Elevated: #334155 (Slate 700)

Semantic Colors:
- Success: #10B981 (Emerald 500)
- Warning: #F59E0B (Amber 500)
- Error: #EF4444 (Red 500)
- Info: #3B82F6 (Blue 500)

Light Mode (optional):
- Background: #F8FAFC (Slate 50)
- Surface: #FFFFFF
- Text Primary: #0F172A
- Text Secondary: #64748B
```

### 1.2 Typography System
```
Font Family: "Plus Jakarta Sans" (Modern, geometric, premium)
Fallback: "Inter", system-ui

Type Scale:
- Display: 48px/56px, weight 800
- H1: 36px/44px, weight 700
- H2: 28px/36px, weight 600
- H3: 22px/28px, weight 600
- H4: 18px/24px, weight 600
- Body Large: 16px/24px, weight 400
- Body: 14px/20px, weight 400
- Caption: 12px/16px, weight 500
- Overline: 10px/16px, weight 600, uppercase, tracking 1.5px
```

### 1.3 Spacing & Layout System
```
Base Unit: 4px
Spacing Scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96

Container:
- Mobile: 16px padding
- Tablet: 24px padding
- Desktop: 24px padding, max-width 1280px

Card:
- Border Radius: 16px (small), 20px (medium), 24px (large)
- Padding: 16px, 20px, 24px
- Gap between cards: 16px, 24px
```

### 1.4 Component Specifications
```
Buttons:
- Border Radius: 12px
- Height: 48px (large), 40px (medium), 32px (small)
- Padding: 16px 24px
- Shadow: 0 4px 14px rgba(79, 70, 229, 0.25)
- Hover: scale(1.02), increased shadow
- Active: scale(0.98)
- Gradient buttons for primary actions

Input Fields:
- Border Radius: 12px
- Height: 56px
- Background: rgba(30, 41, 59, 0.5)
- Border: 1px solid rgba(148, 163, 184, 0.1)
- Focus: border-color primary, glow effect
- Floating labels with animation

Cards:
- Border Radius: 20px
- Background: rgba(30, 41, 59, 0.6)
- Border: 1px solid rgba(148, 163, 184, 0.08)
- Shadow: 0 8px 32px rgba(0, 0, 0, 0.2)
- Hover: elevated shadow, subtle border glow

Navigation:
- Bottom Navigation for mobile (height: 72px)
- Sidebar for desktop (width: 280px)
- Active indicator with pill shape
```

## Phase 2: Screen Redesigns

### 2.1 Splash Screen
```
- Duration: 2.5 seconds
- Logo animation: Scale + fade in with bounce
- Background: Animated gradient mesh
- Progress indicator (optional)
- Auto-navigate to Login (if not authenticated) or Dashboard
```

### 2.2 Login Screen
```
Layout: Centered card on gradient mesh background
Elements:
- Logo with tagline
- Email input with icon
- Password input with show/hide toggle
- "Remember me" checkbox
- Primary CTA: "Sign In" (gradient button)
- Secondary: "Forgot Password?"
- Divider with "or"
- Social login buttons (Google, Apple, GitHub)
- Link to Register

Micro-interactions:
- Input focus: label floats up, border glow
- Button hover: subtle lift + glow
- Loading state with spinner
```

### 2.3 Registration Screen
```
Layout: Multi-step or scrollable form
Elements:
- Step indicator (1/3, 2/3, 3/3)
- Step 1: Email, Password, Confirm Password
- Step 2: Full Name, Phone (optional)
- Step 3: Terms acceptance
- Progress bar
- Back/Next buttons
- Link to Login

Validation:
- Real-time inline validation
- Password strength indicator
- Error states with shake animation
- Success checkmarks
```

### 2.4 Dashboard/Home Screen
```
Layout: Scrollable with sections
Sections:
1. Welcome header with user greeting + date
2. Quick Stats Cards (4-column grid):
   - Total Scans
   - Active Alerts
   - Protected Accounts
   - Risk Score Average
3. Recent Activity (list)
4. Quick Actions (scan, password check)
5. Threat Level Indicator

Card Design:
- Glass morphism with gradient borders
- Icons with circular backgrounds
- Trend indicators (up/down arrows)
```

### 2.5 Scanner Screen
```
Layout: Full-width input with visual feedback
Elements:
- Search input (large, prominent)
- Scan type selector (Email/Username/Phone)
- Recent searches (collapsible)
- Scan button with pulse animation

During Scan:
- Animated scanning visualization
- Step-by-step status updates
- Progress ring animation

Results:
- Animated reveal
- Risk score with gauge
- Breach summary cards
```

### 2.6 Results Screen
```
Layout: Card-based with visual hierarchy
Elements:
- Risk score gauge (animated)
- Risk level badge (color-coded)
- Breach summary cards
- Affected data types
- Recommended actions
- "View Full Report" CTA

States:
- No breaches: Success animation + message
- Some breaches: Warning + details
- High risk: Alert animation + urgent CTAs
```

### 2.7 Password Analyzer Screen
```
Layout: Single card, focused
Elements:
- Large password input
- Real-time strength meter
- Strength breakdown:
  - Length check
  - Uppercase check
  - Numbers check
  - Special chars check
  - Common pattern check
- Password visibility toggle
- Suggestions list
- "Generate Strong Password" button
```

### 2.8 Profile Page
```
Layout: Header + sections
Elements:
- Profile header:
  - Avatar (editable, with edit icon)
  - Name, email
  - Member since date
  - Edit profile button
- Stats section:
  - Total scans
  - Account age
  - Security score
- Account section:
  - Linked accounts
  - 2FA status
- Danger zone:
  - Delete account
```

### 2.9 Settings Page
```
Layout: Grouped list with sections
Sections:
1. Account:
   - Edit Profile
   - Change Password
   - Two-Factor Authentication
2. Preferences:
   - Theme (Light/Dark/System)
   - Notifications
   - Language
3. Privacy:
   - Data Export
   - Delete Account
4. About:
   - Version
   - Terms of Service
   - Privacy Policy
   - Open Source Licenses

Elements:
- Grouped cards with dividers
- Toggle switches
- Selection rows with chevrons
- Section headers
```

## Phase 3: UX Improvements

### 3.1 Navigation
- Implement Bottom Navigation for mobile (Scanner, Password, Dashboard, Profile)
- Add Navigation Rail for desktop
- Smooth page transitions with shared element animations

### 3.2 Empty States
- Custom illustrations for each empty state
- Action-oriented messages
- CTA buttons

### 3.3 Loading States
- Skeleton screens for content loading
- Shimmer effects
- Contextual loading indicators

### 3.4 Feedback States
- Toast notifications for actions
- Snackbar for quick messages
- Modal confirmations for destructive actions

### 3.5 Animations
- Page transitions: 300ms ease-out
- Micro-interactions: 150ms
- Loading: 2s continuous
- Staggered list animations: 50ms delay between items

## Phase 4: Accessibility

### 4.1 Contrast Ratios
- Text on background: minimum 4.5:1
- Large text: minimum 3:1
- UI elements: minimum 3:1

### 4.2 Touch Targets
- Minimum size: 44x44px
- Spacing between: 8px

### 4.3 Screen Reader Support
- Proper ARIA labels
- Semantic HTML
- Focus indicators

### 4.4 Additional
- Reduced motion support
- High contrast mode
- Font size scaling

## Implementation Priority

1. **Week 1**: Design System Setup
   - Install Plus Jakarta Sans
   - Update Tailwind config
   - Create base components

2. **Week 2**: Core Screens
   - Splash Screen
   - Login/Register
   - Dashboard

3. **Week 3**: Feature Screens
   - Scanner
   - Results
   - Password Analyzer

4. **Week 4**: Profile & Settings
   - Profile Page
   - Settings Page
   - Polish & Animations

5. **Week 5**: Testing & Polish
   - Accessibility audit
   - Performance optimization
   - Bug fixes

