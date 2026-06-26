# Button

Primary interactive element for ELARA. All-caps, flat, never rounded.

Use `variant="primary"` (ink background) for the dominant action on a page. Use `variant="secondary"` for secondary actions. Use `variant="ghost"` for in-copy text links (e.g. "View the collection →"). Use `variant="stone"` for newsletter / newsletter-adjacent CTAs.

```jsx
<Button variant="primary" size="md">View the collection →</Button>
<Button variant="secondary" size="sm">Learn more</Button>
<Button variant="ghost">View all pieces</Button>
<Button variant="stone" size="lg">Subscribe</Button>
<Button variant="primary" disabled>Sold out</Button>
```

## Notable props
- `as="a"` — renders as anchor tag (pass `href` too)
- `disabled` — 40% opacity, non-interactive
- `size` — sm (11px / 10px-20px) · md (12px / 14px-28px) · lg (13px / 18px-36px)

## Hover
- primary → stone background
- secondary → ink background, bg text
- ghost → stone color + stone underline
