# ProductCard

The core ELARA e-commerce card. 3/4 aspect ratio image area on linen, name + material + price below. Hover darkens the image area and reveals a dark "View details" strip from the bottom.

```jsx
<ProductCard
  name="Arno Tote"
  material="Vegetable tanned · Natural tan"
  price="$680"
/>
<ProductCard
  name="Ponte Saddle"
  material="Pebble grain · Cognac"
  price="$490"
  badge="New"
/>
<ProductCard
  name="Lucia Clutch"
  material="Smooth calf · Midnight"
  price="$310"
  imageSrc="/path/to/image.jpg"
  href="/products/lucia-clutch"
/>
```

## Notes
- Omit `imageSrc` to show the built-in SVG bag placeholder
- `badge` shows a small flat label in the top-left corner of the image area
- `href` wraps the whole card in an anchor
