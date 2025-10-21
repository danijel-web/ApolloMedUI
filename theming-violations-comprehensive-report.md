# COMPREHENSIVE THEMING VIOLATIONS REPORT - ApolloMed.UI Web App
## Last Updated: October 17, 2025 (Post-PR Update)

## Executive Summary
This report documents **300+ theming violations** across **100+ files** in the web-app project. While a design system foundation exists in `shared/styles/tailwind-base.scss`, critical CSS variables used throughout the application remain undefined, causing potential runtime failures.

**CRITICAL STATUS**: ❌ Most violations remain unfixed. Only the Dashboard component has been updated.

### Latest PR Changes:
✅ **Dashboard Component Fixed** - Now uses proper Tailwind classes instead of undefined CSS variables

---

## TABLE OF CONTENTS
1. [Undefined CSS Variables](#1-undefined-css-variables-critical-issue) ❌
2. [Hardcoded Colors](#2-hardcoded-colors) ❌
3. [JavaScript-based Responsive Logic](#3-javascript-based-responsive-logic) ❌
4. [Inline Styles and ngStyle](#4-inline-styles-and-ngstyle) ❌
5. [Important Flag Abuse](#5-important-flag-abuse) ❌
6. [Calc() with Magic Numbers](#6-calc-with-magic-numbers) ❌
7. [Responsive Text Anti-patterns](#7-responsive-text-anti-patterns) ❌
8. [Arbitrary Spacing Values](#8-arbitrary-spacing-values) ⚠️
9. [Non-semantic Class Names](#9-non-semantic-class-names) ❌
10. [Shadow Utilities](#10-shadow-utilities) ❌
11. [Layout Component Issues](#11-layout-component-issues) ❌
12. [Shared Component Issues](#12-shared-component-issues) ❌
13. [Feature-specific Issues](#13-feature-specific-issues) ❌

---

## 1. UNDEFINED CSS VARIABLES (Critical Issue) ❌

### Issue Status: NOT FIXED
The web-app uses CSS variables that are NOT defined anywhere in the codebase, causing potential runtime failures.

### Missing Variable Definitions

#### Spacing Variables (All Undefined)
```
--mx_auto, --px_8, --px_12, --px_16, --px_18, --px_24, --px_32, --px_72, --px_180
--py_4, --py_8, --py_12, --py_16, --py_24, --py_32, --py_48, --py_64
--mt_4, --mt_8, --mt_10, --mt_16, --mt_24, --mt_32, --mt_40, --mt_100, --mt_128
--mb_8, --mb_16, --mb_24, --mb_32
--mr_8
--p_8, --p_16, --p_24, --p_32
--pt_16, --pt_24, --pt_32, --pt_64
--pb_16, --pb_24, --pb_32, --pb_48
--gap_8, --gap_12, --gap_16, --gap_24, --gap_32
```

#### Dimension Variables (All Undefined)
```
--w_0, --w_16, --w_32, --w_40, --w_64, --w_136, --w_360, --w_530, --w_540
--h_16, --h_32, --h_40, --h_64, --h_360, --h_80vh
--top_0, --right_0
```

#### Typography Variables (All Undefined)
```
--font_semi, --font_medium, --font_normal
```

#### Border Radius Variables (All Undefined)
```
--rounded_6, --rounded_8, --rounded_10, --rounded_12, --rounded_full
```

#### Color Variables
**Defined (in tailwind-base.scss)**: `--color-content_24` through `--color-content_33` only
**Undefined**: All other color-content variables including:
- `--color-content_1` through `--color-content_23`
- `--color-content_34` through `--color-content_98`
- `--color-content_16`, `--color-content_39`, `--color-content_47`, `--color-content_58`, `--color-content_73`, `--color-content_76`, `--color-content_96`

### Dashboard Component ✅ FIXED
**File:** `/apps/web-app/src/app/components/dashboard/dashboard.component.html`
```html
OLD: Line 1: <div class="container mx-[var(--mx_auto)] px-[var(--px_16)] py-[var(--py_32)]">
NEW: Line 1: <div class="container mx-auto px-4 py-8">

OLD: Line 11: <div class="grid grid-cols-3 gap-[var(--gap_16)]">
NEW: Line 11: <div class="grid grid-cols-3 gap-4">
```
**Status:** ✅ FIXED - Now using proper Tailwind classes

### Settings Component
**File:** `/apps/web-app/src/app/features/settings/settings.component.html`
```html
Line 3: <div class="flex gap-[var(--gap_32)] px-[var(--px_180)] py-[var(--py_32)] h-[var(--h_80vh)]">
Line 5: px-[var(--px_32)] py-[var(--py_24)] gap-[var(--gap_16)]
Line 9: px-[var(--px_12)] py-[var(--py_4)]
Line 43: px-[var(--px_16)] py-[var(--py_8)]
Line 47: mt-[var(--mt_8)] rounded-[var(--rounded_6)] py-[var(--py_12)] px-[var(--px_18)]
```

### Patient Brief Component
**File:** `/apps/web-app/src/app/features/patient-brief/patient-brief.component.html`
```html
Line 5: mt-[var(--mt_8)]
Line 20: mt-[var(--mt_10)]
Line 37: w-[var(--w_530)] rounded-[var(--rounded_12)] px-[var(--px_72)] pt-[var(--pt_64)] pb-[var(--pb_48)]
Line 39: mb-[var(--mb_32)]
Line 41: gap-[var(--gap_16)] mt-[var(--mt_40)]
Line 44: !px-[var(--px_18)] !py-[var(--py_12)]
```

### Shortcut Component
**File:** `/apps/web-app/src/app/features/shortcut/shortcut.component.html`
```html
Line 16: !w-[var(--w_32)] !h-[var(--h_32)]
```

**File:** `/apps/web-app/src/app/features/shortcut/components/create-shortcut-dialog/create-shortcut-dialog.component.html`
```html
Line 3: mb-[var(--mb_24)]
Line 5: gap-[var(--gap_16)]
Line 25: gap-[var(--gap_8)] p-[var(--p_8)]
Line 28: [var(--mt_4)]
Line 31: top-[var(--top_0)] right-[var(--right_0)] !w-[var(--w_16)] !h-[var(--h_16)]
Line 39: gap-[var(--gap_8)] mt-[var(--mt_24)]
Line 41: !rounded-rounded-[var(--rounded_10)] !px-[var(--px_16)] !py-[var(--py_8)]
```

### Patient Profile Component CSS
**File:** `/apps/web-app/src/app/features/patient-profile/patient-profile.component.css`
```css
Line 174: gap: var(--gap_8);
Line 175: background: var(--color-content_58);
Line 176: border-radius: var(--rounded_12);
Line 177: padding: var(--py_8) var(--px_8);
Line 178: margin-bottom: var(--mb_16);
Line 187: padding: var(--py_8) var(--px_16);
Line 188: border-radius: var(--rounded_8);
Line 190: background: var(--color-content_73);
Line 191: color: var(--color-content_96);
Line 192: font-weight: var(--font_medium);
Line 196: border: 1px solid var(--color-content_16);
Line 197: margin-right: var(--mr_8);
Line 205: background: var(--color-content_47);
Line 206: color: var(--color-content_76);
Line 207: border-color: var(--color-content_47);
Line 216: border-radius: 0 0 var(--rounded_12) var(--rounded_12);
Line 218: border-bottom: 1px solid var(--color-content_39);
Line 226: gap: var(--gap_12) !important;
Line 232: margin-bottom: var(--mb_8) !important;
```

### Total Count: 95+ instances of undefined CSS variables across all components (reduced from 100+)

**Components Fixed:**
- ✅ Dashboard Component - 4 violations fixed

**Components Still Requiring Fixes:**
- ❌ Settings Component - All violations remain
- ❌ Patient Brief Component - All violations remain
- ❌ Shortcut Component - All violations remain
- ❌ Patient Profile Component CSS - All violations remain
- ❌ 90+ other files with undefined CSS variables

---

## 2. HARDCODED COLORS ❌

### Issue Status: NOT FIXED
Hardcoded color values throughout the codebase instead of using design system tokens.

### 2.1 Hex Colors in SCSS Files

**File:** `/apps/web-app/src/styles.scss`
```scss
Line 248: border: 1px solid #ddd;
Line 254: background-color: #003B7E;
Line 276: color: #0D6EFD;
Line 284: color: #666;
Line 296: background-color: #ddd;
Line 309: color: #666;
Line 324: color: #666;
Line 332: color: #666;
Line 350: background: linear-gradient(90deg, #1f1c2c, #928dab);
Line 351: color: #f0f0f0;
Line 357: border-top: 1px solid rgba(255, 255, 255, 0.1);
Line 400: background-color: #007bff;
Line 408: background-color: #0056b3;
Line 430: background-color: #0056b3;
Line 438: background-color: #f5f5f5;
Line 480: border-bottom: 1px solid #ddd;
Line 485: background: linear-gradient(90deg, #1f1c2c, #928dab);
Line 486: color: #f0f0f0;
Line 513: background: #d4dde6;
```

**File:** `/apps/web-app/src/material-theme.scss`
```scss
Line 304: color: #d1d5db;
Line 315: color: #fff;
Line 321: color: #fff;
Line 326: color: #fff;
Line 392: border: 1px solid var(--mat-outline, #e5e7eb);
Line 425: --mdc-protected-button-label-text-color: #ffffff;
```

**File:** `/apps/web-app/src/app/features/patient-create-appointment/patient-create-appointment.component.scss`
```scss
Lines 11-37: Complete redefinition of design system colors locally:
$ds-muted: #6b7280;
$ds-text: #374151;
$ds-border: #d1d5db;
$ds-border-hover: #9ca3af;
$ds-bg: #ffffff;
$ds-bg-muted: #f3f4f6;
$ds-brand: #2563eb;
$ds-brand-hover: #1d4ed8;
$ds-danger: #ef4444;
$ds-success: #10b981;
$ds-muted-2: #9ca3af;
$ds-secondary-bg: #e5e7eb;
$ds-secondary-bg-hover: #d1d5db;
$ds-secondary-text: #1f2937;
$ds-secondary-border: #e5e7eb;

Line 41: background-color: #f9fafb;
Line 72: border-bottom: 1px solid #e5e7eb;
Line 79: border-top: 1px solid #e5e7eb;
Line 97: color: #4b5563;
Line 103: color: #4b5563;
Line 113: background: #e5e7eb;
Line 369: color: #d1d5db;
Line 427: color: #fff;
Line 464: stroke: #ffffff;
Line 478: background: #f1f5f9;
Line 483: background: #cbd5e1;
Line 487: background: #94a3b8;
Lines 494-539: Multiple hardcoded colors
```

### 2.2 Hardcoded Colors in HTML Templates

**File:** `/apps/web-app/src/app/features/patient-review/patient-review.component.html`
```html
Line 129: !bg-[#f9fafb]
Line 136: !text-[#c9c9c9]
Line 327: <mat-icon class="!text-[#66afef] 2xl:!text-[32px]">
Line 333: <mat-icon class="!text-[#66afef] 2xl:!text-[32px]">
Line 348: <mat-icon class="!text-[#618aaf] 2xl:!text-[32px]">
Line 353: <mat-icon class="!text-[#9ecefc] 2xl:!text-[32px]">
Line 358: <mat-icon class="!text-[#a9bed2] 2xl:!text-[32px]">
Line 362: <mat-icon class="!text-[#f6b1c0] 2xl:!text-[32px]">
Line 675: 'border': '2px solid #C6C6C6'
```

**File:** `/apps/web-app/src/app/features/work-hours/work-hours.component.html`
```html
Line 58: [ngStyle]="{ 'background': (i % 2 === 1) ? 'white' : '#F6F6F6'}"
Line 65: [ngStyle]="{ 'background': isWorkHourActive(index, time) ? '#66B5FF' : '' }"
```

**File:** `/apps/web-app/src/app/shared/components/app-select/app-select.component.html`
```html
Line 6: <mat-icon class="float-right !text-[#757575] !text-[18px]">
```

**File:** `/apps/web-app/src/app/shared/components/app-image-picker/app-image-picker.component.html`
```html
Line 41: <mat-icon class="!text-[#6f777e]" style="font-size: 7rem;">
```

**File:** `/apps/web-app/src/app/shared/components/collapsible-panel/collapsible-panel.component.html`
```html
Line 25: '!text-[#f6c845]': data.alertType === 1,
Line 26: '!text-[#d5452f]': data.alertType === 2,
```

**File:** `/apps/web-app/src/app/features/patient-profile/patient-profile.component.css`
```css
Line 5: background-color: #d9dde2;
Line 16: color: #6f777e;
Line 30: color: #717680;
Line 38: color: #414651;
```

### Total Count: 100+ hardcoded color instances

---

## 3. JAVASCRIPT-BASED RESPONSIVE LOGIC ❌

### Issue Status: NOT FIXED
Multiple components still use JavaScript for responsive behavior instead of CSS media queries.

### 3.1 Components Using window.innerWidth and screenWidth

**File:** `/apps/web-app/src/app/features/home/home.component.ts`
```typescript
Line 47: screenWidth: number;
Line 50: this.screenWidth = window.innerWidth;
Line 61: @HostListener('window:resize', ['$event'])
Line 63: this.screenWidth = event.target.innerWidth;
Lines 106-114: 
  if (this.screenWidth > 1536) {
    return 7;
  } else if (this.screenWidth > 1280 && this.screenWidth < 1536) {
    return 6;
  } else if (this.screenWidth > 1024 && this.screenWidth < 1280) {
    return 5;
  } else if (this.screenWidth > 768 && this.screenWidth < 1024) {
    return 4;
  } else if (this.screenWidth > 640 && this.screenWidth < 768) {
    return 3;
  }
```

**File:** `/apps/web-app/src/app/features/work-hours/work-hours.component.ts`
```typescript
Line 36: public screenWidth: number;
Line 56: this.screenWidth = window.innerWidth;
Line 62: @HostListener('window:resize', ['$event'])
Line 64: this.screenWidth = event.target.innerWidth;
```

**File:** `/apps/web-app/src/app/features/patient-profile/patient-profile.component.ts`
```typescript
Line 65: screenWidth: number;
Line 92: @HostListener('window:resize', ['$event'])
Line 94: this.screenWidth = event.target.innerWidth;
Line 98: this.screenWidth = window.innerWidth;
Line 257: if (window.innerWidth < 770) {
Line 334: if (window.innerWidth < 770) {
```

**File:** `/apps/web-app/src/app/features/message-box/message-box.component.ts`
```typescript
Line 44: public screenWidth: number;
Line 102: this.screenWidth = window.innerWidth;
Line 105: @HostListener('window:resize', ['$event'])
Line 107: this.screenWidth = event.target.innerWidth;
```

**File:** `/apps/web-app/src/app/features/home/components/work-list/work-list.component.ts`
```typescript
Line 60: screenWidth: number = 0;
Line 78: @HostListener('window:resize', ['$event'])
Line 80: this.screenWidth = event.target.innerWidth;
Line 84: this.screenWidth = window.innerWidth;
Lines 245-257: Complex screenWidth logic for calculating items
```

**File:** `/apps/web-app/src/app/features/patient-review/patient-review.component.ts`
```typescript
Lines 317-318: screenWidth: number = 0;
Line 373: this.screenWidth = window.innerWidth;
Line 396: @HostListener('window:resize', ['$event'])
Line 398: this.screenWidth = event.target.innerWidth;
Lines 648-662: Complex responsive calculations
```

**File:** `/apps/web-app/src/app/features/calendar/calendar.component.ts`
```typescript
Line 54: screenWidth: number;
Line 64: this.screenWidth = window.innerWidth;
Line 71: @HostListener('window:resize', ['$event'])
Line 73: this.screenWidth = event.target.innerWidth;
Lines 105-171: Complex time calculations based on screenWidth
```

### 3.2 HTML Templates Using screenWidth Conditionals

**File:** `/apps/web-app/src/app/features/message-box/message-box.component.html`
```html
Line 18: <div *ngIf="messages.length > 0 && screenWidth >= 560">
Line 36: [ngClass]="{'w-full': screenWidth < 560}"
Line 97: [ngClass]="{'flex-col': screenWidth < 1024, 'flex-row': screenWidth >= 1024}"
Line 98: [ngClass]="{'justify-between': screenWidth < 1024, 'justify-start': screenWidth >= 1024}"
Line 107: [ngClass]="screenWidth < 1024 ? 'justify-between' : ''"
```

**File:** `/apps/web-app/src/app/features/patient-profile/components/disclusures-consents/disclusures-consents.component.html`
```html
Line 34: [ngClass]="screenWidth < 900 ? 'flex-col' : 'flex-row'"
```

**File:** `/apps/web-app/src/app/features/home/components/work-list/work-list.component.html`
```html
Line 31: <div *ngIf="screenWidth > 470"
```

### Total Count: 15+ components with JavaScript responsive logic

---

## 4. INLINE STYLES AND NGSTYLE ❌

### Issue Status: NOT FIXED

### 4.1 ngStyle Directive Usage

**File:** `/apps/web-app/src/app/features/patient-review/patient-review.component.html`
```html
Line 19: [ngStyle]="{ height: 'calc(100vh - 96px)' }"
Line 307: [ngStyle]="{ height: eventId ? 'calc(100vh - 96px)' : '192px' }"
Line 342: [ngStyle]="openMedication ? {'background': 'var(--ds-bg-surface)', 'border': '2px solid #C6C6C6'} : {'background': 'var(--ds-bg-subtle)'}"
Line 387: [ngStyle]="{ height: rightSidebarHeight }"
Line 675: [ngStyle]="openMedication ? {'background': 'var(--ds-bg-surface)', 'border': '2px solid #C6C6C6'} : {'background': 'var(--ds-bg-subtle)'}"
```

**File:** `/apps/web-app/src/app/features/work-hours/work-hours.component.html`
```html
Line 45: <div style="overflow-x: auto;">
Line 58: [ngStyle]="{ 'background': (i % 2 === 1) ? 'white' : '#F6F6F6'}"
Line 65: [ngStyle]="{ 'background': isWorkHourActive(index, time) ? '#66B5FF' : '' }"
```

**File:** `/apps/web-app/src/app/features/home/components/work-list/work-list.component.html`
```html
Line 78: [ngStyle]="{ height: workListItemsHeight }"
```

**File:** `/apps/web-app/src/app/features/patient-review/components/modal/close-event/close-event-modal.component.html`
```html
Line 4: [ngStyle]="screenWidth < 640 ? {'width': 'calc(100vw - 32px)'} : {'width': '1089px'}"
```

**File:** `/apps/web-app/src/app/features/patient-review/components/modal/prescriptionCenter/prescription-center-modal.component.html`
```html
Line 4: [ngStyle]="screenWidth < 640 ? {'width': 'calc(100vw - 32px)'} : {'width': '1051.2px'}"
```

### 4.2 Inline Style Attributes

**File:** `/apps/web-app/src/app/features/patient-profile/components/responsible-nurses-doctors/responsible-nurses-doctors.component.html`
```html
Line 58: <mat-icon style="font-size: 2.5rem; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center;">
```

**File:** `/apps/web-app/src/app/features/patient-profile/components/contacts-organizations/contacts-organizations.component.html`
```html
Line 82: <mat-icon style="font-size: 2.5rem; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center;">
```

**File:** `/apps/web-app/src/app/shared/components/app-image-picker/app-image-picker.component.html`
```html
Line 41: <mat-icon style="font-size: 7rem;">person</mat-icon>
```

### Total Count: 25+ inline styles and ngStyle usages

---

## 5. IMPORTANT FLAG ABUSE ❌

### Issue Status: NOT FIXED

### 5.1 SCSS Files

**File:** `/apps/web-app/src/material-theme.scss`
```scss
Line 50: display: inline-flex !important;
Line 85: display: inline-flex !important;
Lines 433-451:
  margin: 0 !important;
  padding: 0 !important;
  height: 0 !important;
  min-height: 0 !important;
  line-height: 0 !important;
  overflow: hidden !important;
  display: none !important;
  content: none !important;
```

**File:** `/apps/web-app/src/styles.scss`
```scss
Line 497: display: none !important;
Line 498: width: 0 !important;
Line 499: height: 0 !important;
Line 543: background-color: #16a34a !important;
Line 544: color: white !important;
Line 548: background-color: #dc2626 !important;
Line 549: color: white !important;
```

**File:** `/apps/web-app/src/app/layout/header/header.component.scss`
```scss
Line 3: background-color: var(--bg) !important;
Line 103: background: transparent !important;
Line 104: border: 0 !important;
```

### 5.2 HTML Templates with !important Classes

**File:** `/apps/web-app/src/app/features/shortcut/shortcut.component.html`
```html
Line 5: class="3xl:!text-[24px] 2xl:!text-[21.5px] !text-[19px] 3xl:!leading-[32px] 2xl:!leading-[28.5px] !leading-[25.5px]"
Line 15: class="3xl:!text-[32px] 2xl:!text-[28.5px] !text-[25.5px]"
Line 16: !text-[var(--color-content_98)] text-[var(--color-content_68)] !w-[var(--w_32)] !h-[var(--h_32)]
Line 19: class="3xl:!text-[16px] 2xl:!text-[14.5px] !text-[12.5px]"
Line 21: class="3xl:!text-[12px] 2xl:!text-[10.5px] !text-[9.5px]"
Line 28-33: Multiple !text-[...] classes
```

**File:** `/apps/web-app/src/app/features/patient-brief/patient-brief.component.html`
```html
Lines 17-24: Multiple responsive text classes with !important
Line 43-51: Multiple !bg-[...] !text-[...] !rounded !px-[...] !py-[...]
```

**File:** `/apps/web-app/src/app/features/patient-review/patient-review.component.html`
```html
Line 25: !text-[16px]
Line 27: !text-[14.5px] !leading-[19px]
Line 37-41: Multiple !text-[...] classes
Line 129: !rounded-xl !shadow-none !border-[...] !border !p-6 !bg-[...]
Lines 327-362: Multiple icon classes with !text-[color]
```

### Total Count: 150+ !important usages

---

## 6. CALC() WITH MAGIC NUMBERS ❌

### Issue Status: NOT FIXED

### 6.1 SCSS Files

**File:** `/apps/web-app/src/styles.scss`
```scss
Line 134: height: calc(100vh - 280px - 98px);
Line 138: height: calc(100vh - 280px);
Line 144: height: calc(100vh - 270px - 98px);
Line 148: height: calc(100vh - 270px);
Line 154: height: calc(100vh - 280px - 98px);
Line 158: height: calc(100vh - 280px);
Line 169: height: calc(100vh - 295px - 98px);
Line 173: height: calc(100vh - 295px);
Line 214: height: calc(100vh - 320px - 98px);
Line 218: height: calc(100vh - 320px);
```

### 6.2 HTML Templates

**File:** `/apps/web-app/src/app/features/patient-review/patient-review.component.html`
```html
Line 19: [ngStyle]="{ height: 'calc(100vh - 96px)' }"
Line 101: 'w-full md:w-[calc(100vw-310px)] xl:w-[calc(100vw-630px)]'
Line 102: 'w-full xl:w-[calc(100vw-560px)] 2xl:w-[calc(100vw-625px)]'
Line 113: h-[calc(100vh-225px)] sm:h-[calc(100vh-235px)] md:h-[calc(100vh-245px)] lg:h-[calc(100vh-260px)] xl:h-[calc(100vh-280px)] 2xl:h-[calc(100vh-305px)]
Line 307: [ngStyle]="{ height: eventId ? 'calc(100vh - 96px)' : '192px' }"
Line 385: 'w-[calc(100vw-100px)]'
```

**File:** `/apps/web-app/src/app/features/calendar/calendar.component.html`
```html
Line 74: w-[calc(100vw-155px)] sm:w-[calc(100vw-153px)] md:w-[calc(100vw-227px)] lg:w-[calc(100vw-307px)] xl:w-[calc(100vw-405px)] 2xl:w-[calc(100vw-485px)]
```

**File:** `/apps/web-app/src/app/features/patient-review/components/medication-list/medication-list.component.html`
```html
Line 1: h-[calc(100vh-100px)]
Line 2: w-full lg:w-[calc(100vw-240px)] xl:w-[calc(100vw-490px)]
```

**File:** `/apps/web-app/src/app/features/home/components/notes-drawer/notes-drawer.component.html`
```html
Line 1: <div class="h-[calc(100vh-400px)]">
```

### Total Count: 40+ calc() expressions with hardcoded values

---

## 7. RESPONSIVE TEXT ANTI-PATTERNS ❌

### Issue Status: NOT FIXED

### 7.1 Breakpoint-specific Text Sizes with Fractional Pixels

**File:** `/apps/web-app/src/app/features/shortcut/shortcut.component.html`
```html
Line 5: 3xl:!text-[24px] 2xl:!text-[21.5px] !text-[19px] 3xl:!leading-[32px] 2xl:!leading-[28.5px] !leading-[25.5px]
Line 15: 3xl:!text-[32px] 2xl:!text-[28.5px] !text-[25.5px]
Line 19: 3xl:!text-[16px] 2xl:!text-[14.5px] !text-[12.5px] 3xl:!leading-[21px] 2xl:!leading-[19px] !leading-[16.5px]
Line 21: 3xl:!text-[12px] 2xl:!text-[10.5px] !text-[9.5px] 3xl:!leading-[16px] 2xl:!leading-[14.5px] !leading-[12.5px]
```

**File:** `/apps/web-app/src/app/features/patient-brief/patient-brief.component.html`
```html
Line 17: 3xl:!text-[20px] 2xl:!text-[18px] !text-[16px] 3xl:!leading-[27px] 2xl:!leading-[24.5px] !leading-[21.5px]
Line 20: 3xl:!text-[15px] 2xl:!text-[13.5px] !text-[12px] 3xl:!leading-[20px] 2xl:!leading-[18px] !leading-[16px]
Line 24: 3xl:!text-[15px] 2xl:!text-[13.5px] !text-[12px] 3xl:!leading-[20px] 2xl:!leading-[18px] leading-[16px]
```

**File:** `/apps/web-app/src/app/features/settings/settings.component.html`
```html
Line 6: 3xl:!text-[24px] 2xl:!text-[21.5px] lg:!text-[19px] !text-[16.5px]
Line 19: 3xl:!text-[18px] 2xl:!text-[16px] !text-[14.5px]
Multiple similar instances throughout the file
```

### 7.2 Custom Responsive Text Classes

**File:** `/apps/web-app/src/styles.scss`
```scss
Lines 96-220: Complex responsive text system with fractional pixels:
.text_resp_lg {
  font-size: 16px;
  line-height: 21.5px;
}
@media (min-width: 1536px) {
  .text_resp_lg {
    font-size: 18px;
    line-height: 24.5px;
  }
}
// Similar patterns for text_resp_md, text_resp_sm, etc.
```

### Total Count: 50+ instances of pixel-perfect responsive text

---

## 8. ARBITRARY SPACING VALUES ⚠️

### Issue Status: PARTIALLY FIXED
Some hardcoded spacing values remain, particularly large arbitrary values.

### 8.1 Hardcoded Padding Values

**File:** `/apps/web-app/src/app/features/work-hours/work-hours.component.html`
```html
Line 3: px-[150px]
Line 36: px-[54px]
```

**File:** `/apps/web-app/src/app/features/calendar/calendar.component.html`
```html
Line 3: px-[150px]
```

**File:** `/apps/web-app/src/app/features/message-box/message-box.component.html`
```html
Line 3: px-[150px]
```

**File:** `/apps/web-app/src/app/features/patient-profile/patient-profile.component.css`
```css
Line 157: .\32xl\:px-\[180px\] {
  padding-left: 180px;
  padding-right: 180px;
}
```

### Total Count: 60+ arbitrary spacing values

---

## 9. NON-SEMANTIC CLASS NAMES ❌

### Issue Status: NOT FIXED

**File:** `/apps/web-app/src/styles.scss`
```scss
Lines 4-54: Non-semantic text size classes:
.text_10 { font-size: 10px; }
.text_12 { font-size: 12px; }
.text_13 { font-size: 13px; }
.text_14 { font-size: 14px; }
.text_15 { font-size: 15px; }
.text_16 { font-size: 16px; }
.text_17 { font-size: 17px; }
.text_18 { font-size: 18px; }
.text_20 { font-size: 20px; }
.text_24 { font-size: 24px; }
.text_32 { font-size: 32px; }
.text_40 { font-size: 40px; }
.text_112 { font-size: 112px; }

Lines 56-94: Non-semantic line-height classes:
.leading_16 { line-height: 16px; }
.leading_17 { line-height: 17px; }
// etc.
```

---

## 10. SHADOW UTILITIES ❌

### Issue Status: NOT FIXED

**File:** `/apps/web-app/src/styles.scss`
```scss
Line 522: .btn-shadow { box-shadow: 0px 1px 2px #4646461A; }
Line 525: .tab-shadow { box-shadow: 1px 1px 4px #0000001C; }
Line 529: .form-shadow { box-shadow: 0px 3px 6px #32323214; }
Line 533: .table-shadow { box-shadow: 0px 3px 20px #46464614; }
Line 537: .note-shadow { box-shadow: 0px 3px 20px #00000029; }
```

---

## 11. LAYOUT COMPONENT ISSUES ❌

### Issue Status: NOT FIXED

**File:** `/apps/web-app/src/app/layout/header/header.component.scss`
```scss
Line 3: background-color: var(--bg) !important;
Line 103: background: transparent !important;
Line 104: border: 0 !important;
```

**File:** `/apps/web-app/src/app/layout/header/header.component.html`
- Needs analysis for responsive patterns and hardcoded values

---

## 12. SHARED COMPONENT ISSUES ❌

### Issue Status: NOT FIXED

### 12.1 App Input Component
**File:** `/apps/web-app/src/app/shared/components/app-input/app-input.component.html`
```html
Line 5: class="absolute !text-[18px] h-5 w-5 left-2.5 top-1/2 -translate-y-1/2 text-[var(--ds-muted-2)]"
Line 7: <mat-icon class="!text-[18px] !inline-block">
Line 12: !text-[13.5px] !leading-[18px]
Line 18: class="absolute !text-[18px] h-5 w-5 right-2.5 top-[45%]"
Line 20: <mat-icon class="!text-[18px] !inline-block">
```

### 12.2 Collapsible Panel Component
**File:** `/apps/web-app/src/app/shared/components/collapsible-panel/collapsible-panel.component.html`
```html
Line 7: <mat-icon class="!text-[var(--ds-text-dark-secondary)]">
Line 8: class="2xl:!text-[16px] !text-[14.5px] !leading-[19px] text-[var(--ds-text-dark-secondary)]"
Line 10: class="2xl:!text-[14.5px] !text-[12.5px] 2xl:!leading-[19px] !leading-[16.5px] text-white bg-[var(--ds-primary-blue)]"
Line 15: class="!text-[14.5px] !leading-[19px] text-[var(--ds-text-dark-secondary)]"
Line 17: class="2xl:!text-[16px] !text-[14.5px] !leading-[19px] text-[var(--ds-text-dark-secondary)]"
Line 25-27: Hardcoded alert colors
```

---

## 13. FEATURE-SPECIFIC ISSUES ❌

### Issue Status: NOT FIXED

### 13.1 Patient Create Appointment
**File:** `/apps/web-app/src/app/features/patient-create-appointment/patient-create-appointment.component.scss`
- Complete redefinition of design system (lines 11-37)
- Should import from shared/styles/tailwind-base.scss

**File:** `/apps/web-app/src/app/features/patient-create-appointment/conflict-dialog.component.ts`
```typescript
Line 37: color: #d32f2f;
```

### 13.2 Patient Overview
**File:** `/apps/web-app/src/app/features/patient-overview/patient-overview.component.html`
```html
Line 28: class="2xl:!text-[13.5px] !text-xs 2xl:!leading-[18px] !leading-4"
Line 51: class="2xl:!text-[13.5px] !text-xs 2xl:!leading-[18px] !leading-4"
Line 74: class="2xl:!text-[13.5px] !text-xs 2xl:!leading-[18px] !leading-4"
Line 100: class="2xl:!text-[13.5px] !text-xs 2xl:!leading-[18px] !leading-4"
Line 164: class="2xl:!text-[11.5px] !text-[10.5px] 2xl:!leading-[15.5px] !leading-[13.5px]"
```


## VALIDATION CHECKLIST

Before marking this report as resolved, ensure:
- [ ] All undefined CSS variables are defined (95+ remaining)
- [ ] No hardcoded colors remain in codebase (100+ remaining)
- [ ] JavaScript responsive logic is removed (15+ components remaining)
- [ ] !important usage is minimized (150+ remaining)
- [ ] Calc() uses semantic values (40+ remaining)
- [ ] Typography system is semantic
- [ ] Spacing values follow design system (60+ remaining)
- [ ] All components use design tokens

---