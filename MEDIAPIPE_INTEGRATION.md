# Free API Layer: MediaPipe Face Mesh

## Why this matters

The first serious technical layer should be free or nearly free.

MediaPipe Face Mesh can run in the browser and detect facial landmarks without paying per API call.

This is ideal for:
- eye position
- face crop alignment
- glasses overlay placement
- rough face geometry
- visual annotation credibility

## Production CDN concept

Add MediaPipe scripts:

```html
<script src="https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/face_mesh.js"></script>
<script src="https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils/camera_utils.js"></script>
<script src="https://cdn.jsdelivr.net/npm/@mediapipe/drawing_utils/drawing_utils.js"></script>
```

## Basic logic

1. Load uploaded image.
2. Send image to FaceMesh.
3. Extract landmarks.
4. Calculate proxies:
   - face width
   - face height
   - eye distance
   - jaw width
   - forehead width proxy
   - chin point
5. Feed parameters into LooxRules.

## Why not use paid face APIs first?

Because this layer does not create the paid wow moment. It supports it.

Spend money on image generation only after payment.
