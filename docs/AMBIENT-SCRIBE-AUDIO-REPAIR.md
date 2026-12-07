# Ambient scribe narration repair

Article: /blog/test-the-ambient-scribe-before-it-touches-the-chart/

## Finding

The user reported defective audio from 4 to 52 seconds. The original production
MP3 exactly matched the repository asset (SHA-256 `d824dc32d6b1d0e02493a1ec8d1d9d583c6d2adbf8b0fdd57378266ca72b086a`).
FFmpeg decoded all 359.16 seconds without errors; no silence of at least two
seconds below -40 dB was detected. Local faster-whisper small.en recovered the
title but failed to recover the opening paragraph in an initial 0-75 second
transcription. The source narration contains that paragraph correctly.

The December 6 generation run (47665953241) sent 4,801 characters in two requests
(3,998 and 802 characters), saved 5,746,518 bytes, and reported zero errors.
The defect is consistent with a speech-synthesis failure inside the first
request, not a missing paragraph, file delivery mismatch, or chunk-join defect.
Provider-internal causation cannot be established from the available logs.
The long request is context, not a proven cause.

The release gap is confirmed: generate_audio.py and its workflow check file
creation/nonempty output, without checking spoken content against the script.
Site preservation checks protect the saved bytes, not intelligibility.

## Repair and verification

Regenerated the complete narration using the existing configured Fish Audio
voice and model, with five sentence-bounded requests of at most 1,100 characters.
Reviewed local faster-whisper transcripts of every replacement section against
the input text. Normalized word-sequence similarity was 97.3%, 98.8%, 97.4%,
98.9%, and 97.2%; differences included names, acronyms, and number formatting.
The previously missing opening paragraph is recovered, including the decision
to wait and the erroneous plan to start today. This is automated transcription
verification, not a claim of human listening or perfect pronunciation.

Assembled sections with FFmpeg's concat demuxer and stream copy, writing a single
MP3 seek header. Replacement duration: 322.64 seconds (about 5:23).
Replacement SHA-256: `0c176bb368bd5fec294df1cbc44eb6e2cfbdaa1b04d0e7b3e1bc1272862a7055`.

Only the MP3 and its single preservation hash change; article text, frontmatter,
voice, and public URL are preserved. The complete npm run check passed before
repair. Post-repair checks and live hash verification are recorded in the repair
chat. Existing generator behavior is unchanged; shorter chunks alone are not a
quality guarantee. Future narration releases should include speech-to-source
review before publication, especially the opening and each section boundary.
