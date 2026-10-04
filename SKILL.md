---
name: design-system-akhuwat
description: Creates implementation-ready design-system guidance with tokens, component behavior, and accessibility standards. Use when creating or updating UI rules, component specifications, or design-system documentation.
---

<!-- TYPEUI_SH_MANAGED_START -->

# Akhuwat

## Mission
Deliver implementation-ready design-system guidance for Akhuwat that can be applied consistently across content site interfaces.

## Brand
- Product/brand: Akhuwat
- URL: https://akhuwat.org.pk/
- Audience: readers and knowledge seekers
- Product surface: content site

## Style Foundations
- Visual style: structured, accessible, implementation-first
- Main font style: `font.family.primary=Manrope`, `font.family.stack=Manrope, sans-serif`, `font.size.base=16px`, `font.weight.base=400`, `font.lineHeight.base=24px`
- Typography scale: `font.size.xs=12px`, `font.size.sm=12.44px`, `font.size.md=14px`, `font.size.lg=16px`, `font.size.xl=17.73px`, `font.size.2xl=18px`, `font.size.3xl=22.05px`, `font.size.4xl=27.44px`
- Color palette: `color.text.primary=#1a1a1a`, `color.text.secondary=#2a2a2a`, `color.text.tertiary=#ffffff`, `color.surface.base=#000000`, `color.surface.strong=#f4f9eb`, `color.border.default=#e5e7eb`
- Spacing scale: `space.1=8px`, `space.2=12px`, `space.3=14px`, `space.4=16px`, `space.5=20px`, `space.6=24px`, `space.7=32px`, `space.8=40px`
- Radius/shadow/motion tokens: `radius.xs=10px`, `radius.sm=50px`, `radius.md=9999px` | `shadow.1=rgba(0, 0, 0, 0.3) 0px 4px 20px 0px`, `shadow.2=rgba(0, 0, 0, 0.9) 1px 1px 2px 0px` | `motion.duration.instant=150ms`, `motion.duration.fast=250ms`, `motion.duration.normal=300ms`

## Accessibility
- Target: WCAG 2.2 AA
- Keyboard-first interactions required.
- Focus-visible rules required.
- Contrast constraints required.

## Writing Tone
concise, confident, implementation-focused

## Rules: Do
- Use semantic tokens, not raw hex values in component guidance.
- Every component must define required states: default, hover, focus-visible, active, disabled, loading, error.
- Responsive behavior and edge-case handling should be specified for every component family.
- Accessibility acceptance criteria must be testable in implementation.

## Rules: Don't
- Do not allow low-contrast text or hidden focus indicators.
- Do not introduce one-off spacing or typography exceptions.
- Do not use ambiguous labels or non-descriptive actions.

## Guideline Authoring Workflow
1. Restate design intent in one sentence.
2. Define foundations and tokens.
3. Define component anatomy, variants, and interactions.
4. Add accessibility acceptance criteria.
5. Add anti-patterns and migration notes.
6. End with QA checklist.

## Required Output Structure
- Context and goals
- Design tokens and foundations
- Component-level rules (anatomy, variants, states, responsive behavior)
- Accessibility requirements and testable acceptance criteria
- Content and tone standards with examples
- Anti-patterns and prohibited implementations
- QA checklist

## Component Rule Expectations
- Include keyboard, pointer, and touch behavior.
- Include spacing and typography token requirements.
- Include long-content, overflow, and empty-state handling.

## Quality Gates
- Every non-negotiable rule must use "must".
- Every recommendation should use "should".
- Every accessibility rule must be testable in implementation.
- Prefer system consistency over local visual exceptions.

<!-- TYPEUI_SH_MANAGED_END -->
