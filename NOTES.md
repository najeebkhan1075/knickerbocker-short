# Build notes
- Facts verified 2026-12-07 (Smithsonian x2, DCist, UT Austin Ransom
  Center): 28 Jan 1922 Washington DC, Knickerbocker Storm record
  28 inches, flat snow-loaded roof collapsed during silent comedy
  shortly after 9pm show, plaster first, roof broke free taking
  balcony; ~300 inside; 98 died, 133 injured, DC deadliest
  single-day disaster; faulty construction, beams rested on brick
  walls, theatre had met code of its time; DC codes strengthened,
  steel I-beams + better roof support mandated.
- Sensitive treatment: no bodies, no death jokes, collapse from
  outside (roof sinks/tilts, snow puff), memorial wreath ending.
- Template douglas-bader-short; new theatre/marquee/snow/interior
  seats+screen+projector dust/table analogy/I-beam/wreath world.
  Interior set offset x+90, table/I-beam x-90 to avoid town props.
- Script 229 words 17 sentences, voice avocado_v2:vdc_3756
  speed135, 66.713s, 2001 frames, words scale 0.9290.
- Audio: music retimed to beats (dead stop at 30.56s roof split,
  warm return, analogy music-box, memorial callback), SFX -6,
  music +3 section targets ducked. Master via audio/lean_mix.py +
  ffmpeg alimiter (mix.py OOMs under parallel agents): mix.wav
  48kHz stereo 66.713s, measured -13.99 LUFS, TP -1.21 dBTP.
- Shots: 0-254 hook theatre golden, 254-531 neighbours in storm,
  531-655 flat roof snow, 655-917 interior dust/beams, 917-1018
  collapse exterior, 1018-1333 rescue/memorial, 1333-1597 snow-on-
  table, 1597-1838 inquiry/I-beam, 1838-2001 memorial golden.
- tsc clean. Stills inspected at 0.5 (all 9 shots; fixes: cameras
  pulled back, snow unlit white, flakes/drifts shrunk/removed,
  marquee fascia darkened, sets offset, parapet lowered).
- 5-frame 2K env-mode test: CHUNK_START=100 CHUNK_END=104
  render-frames.mjs -> element-100..104.jpeg + out/frames/%05d.png,
  verified 1440x2560 (28.2 s/frame under shared load).
- Platform later: GitHub workflow ~/workspace/knickerbocker-
  workflow-render.yml (20 chunks, stitch -framerate 30 before -i,
  no -shortest) or Modal modal/MODAL_PLAN.md. Repo public, no
  workflows pushed. On finish verify exactly 2001 frames,
  1440x2560, 30fps, ending, blackdetect; numbered delivery +
  Drive "3D 2k shorts" + title/hashtags per parent.
