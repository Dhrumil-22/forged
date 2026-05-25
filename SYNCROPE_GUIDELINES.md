# Syncrope Design System

## Mission
Deliver implementation-ready design-system guidance for Syncrope that can be applied consistently across dashboard web app interfaces.

## Brand
- Product/brand: Syncrope
- URL: https://www.syncrope.com/
- Audience: authenticated users and operators
- Product surface: dashboard web app

## Style Foundations
- Visual style: structured, accessible, implementation-first
- Main font style: `font.family.primary=Outfit`, `font.family.stack=Outfit, sans-serif`, `font.size.base=16px`, `font.weight.base=400`, `font.lineHeight.base=24px`
- Typography scale: 
  - `xs`: 16px
  - `sm`: 20px
  - `md`: 24px
  - `lg`: 30px
  - `xl`: 36px
  - `2xl`: 48px
  - `3xl`: 60px
  - `4xl`: 96px
- Color palette: 
  - `color.text.primary`: #ffffff
  - `color.surface.base`: #000000
  - `color.text.tertiary`: #fafafa
  - `color.text.inverse`: #737373
  - `color.surface.raised`: #f97316 (Orange)
  - `color.surface.strong`: #0a0a0a
  - `color.border.default`: #e5e7eb
- Spacing scale: `space.1=4px`, `space.2=8px`, `space.3=12px`, `space.4=16px`, `space.5=20px`, `space.6=24px`, `space.7=32px`, `space.8=80px`
- Radius/shadow/motion tokens: 
  - `radius.xs`: 3.5px
  - `radius.sm`: 6px
  - `radius.md`: 16px
  - `radius.lg`: 9999px
  - `shadow.1`: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px
  - `motion.duration.instant`: 150ms

## Accessibility
- Target: WCAG 2.2 AA
- Keyboard-first interactions required.
- Focus-visible rules required.
- Contrast constraints required.

## Rules: Do
- Use semantic tokens, not raw hex values in component guidance.
- Every component must define required states: default, hover, focus-visible, active, disabled, loading, error.
- Responsive behavior and edge-case handling should be specified for every component family.
- Accessibility acceptance criteria must be testable in implementation.

## Rules: Don't
- Do not allow low-contrast text or hidden focus indicators.
- Do not introduce one-off spacing or typography exceptions.
- Do not use ambiguous labels or non-descriptive actions.

## Required Output Structure
- Context and goals
- Design tokens and foundations
- Component-level rules (anatomy, variants, states, responsive behavior)
- Accessibility requirements and testable acceptance criteria
- Content and tone standards with examples
- Anti-patterns and prohibited implementations
- QA checklist

## QA Checklist
- [ ] Font family is "Outfit".
- [ ] All colors use semantic tokens (text.primary, surface.base, etc).
- [ ] Spacing adheres to the 4px scale.
- [ ] Buttons define all states (hover, focus, loading, etc).
- [ ] Contrast meets WCAG 2.2 AA standards.
