# Channel Animated Logo - Image Sequence Directory

Place your sequential PNG or WebP frames in this folder:

### Example File Naming:
- `frame_001.png`
- `frame_002.png`
- `frame_003.png`
- ...
- `frame_030.png`

### How to Activate in React:
Open `src/config/channelConfig.js` and set:
```javascript
animatedLogo: {
  enabled: true,
  mode: "sequence",
  sequence: {
    folder: "/logo-sequence/",
    prefix: "frame_",
    extension: ".png",
    startFrame: 1,
    totalFrames: 30, // adjust to your actual number of frames
    fps: 25,         // adjust playback speed
    padZeroes: 3
  }
}
```

The website will automatically load and loop the animated logo smoothly in the navigation bar, live player, and footer!
