# Input

Flat underline field for ELARA forms. Hairline bottom-border only — no box. Focus state darkens the border to full ink. Label is always uppercase stone.

```jsx
<Input label="Email address" type="email" placeholder="you@example.com" />
<Input label="Full name" value={name} onChange={e => setName(e.target.value)} />
<Input label="Email" error="This field is required" />
<Input label="Password" type="password" disabled />
```

## Notable props
- `label` — renders an uppercase stone label above the field
- `error` — shows error text below field; turns label + border red
- `disabled` — 45% opacity, non-interactive
