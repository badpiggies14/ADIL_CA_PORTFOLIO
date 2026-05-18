# ADIL CA Portfolio

## Scroll Hero Frames

1. Unzip `adil_luxury_no_grid_frames.zip` into `/public/frames/`.
2. Verify `frame_0000.jpg` through `frame_0239.jpg` are present. There should be 240 files.
3. Run:

```bash
npm run dev
```

4. Open `http://localhost:3000`.
5. The hero preloads all frames on first load before enabling the scroll-scrub animation.

For production, consider converting the JPEG frames to WebP to reduce the total payload size.
