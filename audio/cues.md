# Knickerbocker Theatre - soundtrack cue sheet

Original synthesized score + SFX (music.py / sfx.py, retimed to this
story: hook march, storm setting, roof-tension theme repeats, snare
roll into dead stop at the 30.56 s roof split, warm return for rescue,
music-box snow-on-table analogy, consequence march, memorial callback
with final chord ~65.95 s). Voice gain only. Music +3 dB standard
(section targets in mix.py, ducked -3 dB under speech), SFX -6 dB
standard (applied levels in sfx.py).

Master built with lean_mix.py (float32/chunked, same stems/automation
as mix.py; mix.py OOMs when parallel build-ahead agents share the VM)
+ ffmpeg alimiter. Final mix.wav: 48 kHz stereo 24-bit, 66.713 s,
integrated approx -14.0 LUFS, true peak approx -1.2 dBTP
(verify with loudnorm/ebur128; see NOTES.md for measured values).
Stems stem_voice/music/sfx.wav at premaster gain are local only
(gitignored); _premaster.wav is a local intermediate.
