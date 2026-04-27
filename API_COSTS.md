# API Cost Strategy

## Rule

Do not generate expensive images before payment.

## Free / Near-Free Layers

1. MediaPipe Face Mesh
- Runs client-side in browser.
- No per-user API cost.
- Good for landmarks and overlays.

2. CSS / Canvas overlays
- Glasses mockups.
- Color tests.
- Face annotation.
- No API cost.

3. Rule Engine
- Pure JS.
- No API cost.

## Paid Layers

### Replicate
Best for fast prototyping.
Costs depend on model and runtime.
Use only after checkout.

### Stability AI
Credit-based.
Good for controlled generation.
Use for image edits or style variations.

### OpenAI Image API
Potentially higher quality.
Could be more expensive.
Use later for premium packs.

## Recommended Cost Control

Free preview:
- photo preview
- landmark overlay
- rule-based recommendations
- blurred board

Base unlock:
- 2 to 4 generated hairstyle outputs

Upsell:
- 8 to 12 generated outputs

## Target Margin

At €14.99 base unlock:
- Stripe fees: roughly €0.50–€0.80
- image API budget: max €1.50–€2.00
- gross margin target: above 75%

If image generation costs exceed €3 per user, move more outputs into upsell.
