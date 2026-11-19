# Kino reference for agent skills (built 2026-11-06)

Sources: the live tool list (`kino-tools.json`, 73 tools, fetched 2026-11-06), `kino-instructions.md` (getKinoInstructions), the 25 Kino skills in
`%APPDATA%\Kino\skills\`, the docs page `/docs/working-with-agents`, and the user's past Kino sessions (call logs and project mounts).
Tags: **[V]** means the text was seen word for word in a schema, skill, doc or real call. **[I]** means it is inferred and should be checked before relying on it.

## 1. What Kino is and how to connect

- Kino (kino.ai) is an AI video editor built on Electron. **Every project is a Remotion (React) composition**: an in-memory browser ESM project with an entry file (`/App.tsx`). The timeline is derived from the authored JSX: each root-level `<Sequence>` is a clip and its `zIndex` is its lane. [V]
- Media is referenced as `src="kino:<media_id>"`, never as a path or URL. New files must first go through `addMediaToKino`. [V]
- MCP endpoint: `http://127.0.0.1:45680/mcp` (HTTP). Claude Code: `claude mcp add kino --transport http http://127.0.0.1:45680/mcp --scope user`. [V docs]
- **Prerequisites** [V]:
  - The Kino desktop app must be open and signed in. Otherwise calls fail with "Kino is not ready yet. Open the app and sign in, then retry."
  - The tool list can change while you work ("Kino tool catalogue changed … Reconnect Kino MCP"). When that happens, reconnect, and do not repeat a mutation whose outcome is unknown.
  - **Free plan: 100 MCP tool calls a week, shared across the organisation.** Pro is unlimited per editor. The user has already hit "Weekly MCP tool-call limit reached" once. Skills must keep the number of calls low (see §5).
- **Source editing for an external agent.** `getCurrentKinoContext` or `openProject` returns `mountDir`, a live local folder (here `%USERPROFILE%\.kino\Projects.nosync\<projectId>\`). Edit `.tsx`/`.ts` files there with normal file tools. Kino syncs them. After writing, check `mountStatus.error` and `recentWarnings`, then screenshot. Never touch `.kino-mount`. [V]
- `projectRead`, `projectPatch`, `projectGlob` and `projectGrep` appear in the skills but are **not in the 73 tools exposed over MCP**. Use mountDir file edits instead. [V: absent from the live list]
- Before authoring, read `skills/remotion/SKILL.md` plus the rule files you need, either locally or with `readFile {path}`. [V]

## 2. MCP tools (all 73, grouped). `?` means optional.

**Session, docs and projects**
- `getKinoInstructions {}` returns the workflow guide. `readKinoDocs {page?}` lists or reads doc pages. `readFile {path:"skills/…"}` reads bundled guides only. [V]
- `getCurrentKinoContext {projectId?}` returns `{selectedProject{id,title,mountStatus{error,retrying,recentWarnings},mountDir}, composition{width,height,fps}}`. [V]
- `listProjects {include?:projects|templates|both, templateKind?:template|brand, limit?≤100}`. [V]
- `createProject {projectName?, width?=3840, height?=2160, fps?=30 (1–240), focus?}` returns `{projectId,title,url,composition}`. **fps can only be set here.** [V]
- `openProject {targetProjectId, focus?}` returns mountDir. `forkProject {projectId, name?}`. `setCompositionSettings {projectId,width,height}` changes frame size only. [V]
- `templates {command:search|inspect|use, query, scope, category, templateId, file_path, mode:insert|newProject|apply, projectId, position, clipDuration, zIndex, name, targetNodeId, props, variant, format:16:9|9:16|1:1}`. [V]
- `publishTemplate {projectId, name?, kind?:template|brand, republishTemplateId?}`. [V]

**Timeline**
- `timelineGet {projectId, requireRuntimeAnalysis?, scope?:root|focused|{parentClipId}, window?{start{frames},end{frames}}, include?{unselected,components,source,editorUi}}` [V]
  - Returns `{playheadFrame, selection[], clips[{clipId:"/App.tsx::jsx:0.12", label, comments, parentClipId, start{frames}, duration{frames}, zIndex, sourceStart{frames}, sourceComponent, linked, components}], comments[]}`.
  - A 150-clip project returned 57–65k characters. Use `window` to keep it small.
- `timelineEdit {projectId, ops[], dryRun?, includeDebug?}`: an ordered, single-transaction edit (op shapes in §3) [V]
  - Returns `{applied, dryRun, summary, changedFiles, clips[{clipId,start,duration,zIndex}]}` plus, where relevant, `validationError`, `bundleError`, `runtimeError` and `authoringWarning`.
  - Edits are kept even when the result fails validation.
- `sceneEditDetect {projectId, targets:"$selection"|[clipId], sourceRange?{startSeconds,endSeconds}, dryRun?}` splits timeline clips at detected cuts. [V]
- `getEffectiveTranscript {projectId, timestampFrequency?=10, timeRange?{start,end}, zIndices?, includeMuted?, format?:markdown|json}` returns what the cut actually says. [V]
- `lookupTimelineText {projectId, queries[{scriptText, prefix?, suffix?, occurrenceNum?}]}` returns timeline seconds and frames, the owning clip and source offsets. If `timingApproximate` is set, the bounds are not exact. [V]
- `addCaptions {projectId, clipId}` uses the built-in basic preset. It writes `/captions/<mediaId>.json` plus a component, links the source with `data-kino-caption-owner`, and returns `filePath` and `componentFilePaths`. [V]
- `getSelectedItems {projectId}`, `getCurrentPlayheadPosition {projectId}`, `setPlayheadPosition {projectId, unit:seconds|frames, value}`. [V]

**Media library**
- `addMediaToKino {sources[≤100], binId?, binName?}` [V]
  - Source types: `{type:"localFile", absolutePath, uploadOriginal?}`, `{type:"url", url, name?, attribution?{source,title,artist,curator,url}}`, `{type:"multiFile", video?, audio[]}`, `{type:"chatAttachment", s3Key}`, `{type:"arenaBlock", blockId, title?, curator?, imageUrl?, ext?}`.
  - Returns mediaIds, `pending` and `failed`, plus `luts[].lutId` for `.cube`/zip packs.
  - Import starts AI analysis (transcript, faces, description).
- `findMedia {glob?, text?, mediaIds?, personIds?, binIds?, mediaType?:image|video|audio|gif|file, searchIn?, context?, date?{from,to,by}, details?, limit?≤200, sortBy?:createdAt|filename|title}`. [V]
- `getMediaFile {mediaId, uploadOriginal?, downloadOriginal?}` returns localPath and original/proxy URLs. Polling it without the flags does not use the MCP allowance. [V]
- `getMediaAnalysisStatus {mediaId}` returns per-step queued, running, ready or failed, plus `retryAfterSeconds`. [V]
- `readVideo {mediaId, transcriptType?:raw|segmented, includeTranscripts?}` returns compact XML: specs, AI description, named people, timed transcript and highlights. [V]
- `lookAtFrames {mediaId, startTime?, endTime?, maxFrames?1–16 (default 9)}` returns a labelled contact sheet (single frame when start equals end) and an s3Key for decisionTool. [V]
- `getMediaDescription {mediaId, startTime, endTime, properties[visual_description|actions|setting|people|interval_summary|mood_theme|objects]}`. [V]
- `visualSemanticSearch` and `transcriptSemanticSearch {searchText, personIds?, playlistIds?(bins), mediaIds?, limit?=20}` search your own library only. [V]
- Bins: `createBin {name, folderType?:MEDIA|DOCUMENT, clips?, parentBinId?}`, `renameBin`, `moveBin`, `deleteBin`, `addMediaToBin {binId, clips}`, `removeMediaFromBin`, `getBins {folderType?, binIds?}`. [V]
- People: `getPeople`, `getPersonInfo`, `createPerson {name, mediaIds}`, `addReferenceFaces`. Notes: `addMediaComment`, `getMediaComments`. [V]
- `stabilizeVideo {mediaId}` analyses the clip. Then apply `effects={[stabilize({amount})]}` imported from `kino`. [V]

**Research and reference**
- `youtubeResearch {topic (≤200 chars), creativeCommonsOnly?}` returns rows in YouTube order: title, channel, duration, watch URL, thumbnail URL and `license` (null means undeclared). Nothing is downloaded. [V]
- `downloadYouTubeVideo {url}` downloads one whole video through Kino Desktop, imports it and returns a mediaId. Only call it after the user has explicitly picked the video. It takes no time range and rejects playlists. [V]
- `searchArenaCorpus {query? | similarToBlockId?, mode?:text|image|both, count?}` searches 2.5M Are.na images and returns a contact sheet plus blockIds and attribution. `listArenaStyles {style?, count?}` browses 256 style clusters. [V]
- `browseMoods {resource?, key?, cursor?, limit?}`, `readMoodsAsset {resource, key?, page?, id}` and `searchMoods {query, limit?, search:{type:"catalog",scope?,cursor?}|{type:"arena",mode?}|{type:"archives",source?}}` cover Kino Moods and the Moving Image Archive (`moving-image-archive`). [V]
- `decisionTool {state?, images?[{s3Key,label}], questions[{id,instructions,type:boolean|choice|score,…}]}` gives read-only probability rankings, for example to screen candidate shots. [V]

**Generation (costs real money)**
- `fal {command:models|schema|pricing|docs|run|result, endpoint?, outputMode?:media|data, query?, input?, category?, limit?, resumeToken?}`. [V]
  - Call `pricing` before every `run`.
  - `run` imports its output and returns mediaIds.
  - Pass existing media as `"kino://media/<id>"`.
  - Default TTS endpoint: `elevenlabs/tts/eleven-v4`. Speech-to-text: `fal-ai/elevenlabs/speech-to-text`, which returns word timestamps.
- `reapi {command:pricing|run|result, model:doubao-seedance-2.5-face|-eco, input, resumeToken?}`: Seedance 2.5 generation and edits, async. [V]

**Colour**: `listLuts {}` returns `{id,label,category,brand}`. Use as `effects={[lut({id, intensity})]}` with `lut` imported from `kino`. [V]

**Verify, render and export**
- `projectScreenshot {projectId, screenshots[≤10]{time?, crop?{x,y,width,height}}}`: several entries give one contact sheet. [V]
- `compareToReference {projectId, referenceMediaId, times[1–8], referenceOffset?, crop?}` returns render, reference and difference images plus meanAbsDiff and renderLooksBlank. [V]
- `projectProfile {projectId, from?, duration?}` reports React render cost. [V]
- `exportVideo {projectId, outputDirectory, exportName?, container?:mp4|webm|mkv|mov|wav|mp3|aac|ogg|flac, videoCodec?:h264|h265|vp8|vp9|av1|prores, audioCodec?, transparent?, videoBitrate?, audioBitrate?, proresProfile?, audioQuality?, videoQuality?, muted?, scale?, keyframeIntervalInSeconds?, startFrame?, endFrame?}` returns `renderTaskId`. [V]
- `getVideoExportTask {renderTaskId}` returns a state of pending, in-progress, done, error, cancelled or not_found, plus the output path and deliveryUrl. [V]
- `exportProject {projectId, format:resolve|premiere|aftereffects|aftereffects-script, operation?:preflight|review|download}` produces an editable project ZIP. Media is referenced, not bundled. [V]

**UI, panels and chats**
- UI: `listUiActions {query?, includeScreen?}`, `runUiAction {actionId, viewId?, args{projectId,…}}`, `highlightUi {actionId}`, `showProgress {source?}`. [V]
- Known action ids include `export::CancelRender` (needs `args.projectId` and `taskId`), `project::Rename`, `export::PreflightProject` and `jobs::OpenTaskList`. [V]
- Panels: `openPanel`, `inspectPanel` and `panelLibrary` serve custom React panels; this needs Settings → Experimental. [V]
- Agent-to-agent: `listPeerChats`, `sendPeerRequest {chatId, requestId, message}`, `getPeerRequest`, `cancelPeerRequest`, `getChatMessages`, `sendChatMessage`. [V]

## 3. Timeline and data model

- **Units.** Everything is in **composition frames** at project fps. Clip trims also use composition frames, never the source file's fps. [V]
  - Tool string times are `"0.5s"` or `"15f"`, and `set` also accepts signed deltas such as `"+30s"`. `timelineGet` returns `{frames:n}`. Screenshot and transcript times are in seconds. [V]
  - At 30 fps, frame = round(seconds × 30). [I]
- **Clip.** A root-level `<Sequence name from durationInFrames trimBefore? playbackRate? layout="none">` wrapping one media element (`<Video>`/`<Audio>` from `@remotion/media`, `<Img>` from `remotion`) or a component. [V]
  - `from` is the timeline in-point, `durationInFrames` the length, `trimBefore` the source in-point.
  - `trimAfter` is a source **end point**, not a length. Prefer `durationInFrames`. [V]
- **Tracks.** There are none as such. The authored `zIndex` is the lane: a higher value renders on top and equal values share a lane. Clips without a zIndex auto-pack. The GUI track index comes from `timelineGet include.editorUi`. [V]
- **IDs.** Clip ids look like `"/App.tsx::jsx:0.150"` (file::jsx:ordinal). Re-read them with `timelineGet` after structural edits. [V format; I stability]
- **Markers.** Kino has no marker object. Use comment ops (point or range, attached to a clip or the timeline) or the playhead. [I]
- **Speed.** Put `playbackRate` on the Sequence (2 means twice as fast and half the length). Pitch is preserved by default. Reverse playback is not supported. timelineEdit has no speed field. [V]
- **Zoom, position and crop.** These are JSX only.
  - Zoom: `style={{scale: String(interpolate(frame,[a,b],[1,1.05],CL))}}`, which is the user's own pattern.
  - Crop: `cropLeft/Right/Top/Bottom` (0–1) on the media element, **not** on the Sequence.
  - Fit: `objectFit:"cover"` fills the frame, `"contain"` shows the whole source. [V]
- **Effects.** `effects={[…]}` on `@remotion/media` `<Video>`, `<Img>` or `<Solid>`. On core `remotion` `<Video>` it is a silent no-op. [V]
  - Built in, from `@remotion/effects/<name>`: `vignette`, `zoomBlur`, `blur`, `colorCorrection` (exposure/contrast/highlights/shadows/temperature/tint/saturation/vibrance), `grayscale`, `noise`, `lightLeak`, `scale`, `chromaticAberration` and about 60 more.
  - Kino's own, from `kino`: `spotlight`, `easyGlow`, `hyperGlitch`, `advancedRadialBlur`, `crtFactory`, `acidCopier`, `waveDistortion`, `lut`, `stabilize`.
  - Keep the arrays inline with literal parameters and animate through an inline `interpolate`.
  - Never make the array conditional; use `disabled:true` to switch an effect off. [V]
  - `vignette()` parameters are not documented in the skills. Inspect them with `readFile skills/remotion/rules/effects.md` or `templates inspect`, or use a radial-gradient `<div>` overlay instead. [I]
- **Audio.**
  - VO, music and SFX are `<Audio src="kino:…">` clips. `volume` is a number from 0 to 1, or keyframed inline: `volume={interpolate(frame,[…],[…],CL)}`. `muted` silences a clip. [V]
  - Inserted B-roll video brings its source audio. Add `muted` in the JSX, because timelineEdit insert has no muted field. [V]
- **Text and captions.**
  - Titles are JSX: a named `<div>` inside a Sequence, with Google fonts loaded through `@remotion/google-fonts/<Family>`, fonts installed on this machine, or `@remotion/fonts` from a URL. [V]
  - Captions come from `addCaptions`, which needs the clip's media transcript. Restyle them by editing the returned JSON and component, or apply one of 17 caption templates (`captions-basic|minimal|boxed|highlight|karaoke|editorial|…`) with `templates use mode:"apply" targetNodeId`. [V]
- **Transitions.** There is no timelineEdit op. Author them in JSX (§4b). [V]

**timelineEdit op shapes** (from the live schema) [V]
```
set        {op:"set", targets:"$selection"|[clipId], position?, duration?, sourceStart?, zIndex?, layout?:"pack", ripple?:"all"|"zIndex"}
insert     {op:"insert", mediaIds:[id], position, duration?, sourceStart?, zIndex?, ripple?:"all"|"zIndex", overwrite?:true(needs zIndex, no ripple)}
delete     {op:"delete", targets, ripple?}            split {op:"split", targets, positions:["12s",…]}
extract    {op:"extract", start, end}                 (cut [start,end) on all tracks, close gap)
insertTime {op:"insertTime", at, duration, ripple?:"all"|"zIndex", zIndex?}   (open empty time; media crossing `at` splits, graphics stretch)
comment    {op:"comment", text, targets?:[one clipId], position?, duration?, id?}   reply {op:"reply", commentId, text}   resolve {op:"resolve", commentId, resolved?}
```
Worked example: a VO from 0 s on lane 0, then a B-roll clip taking source 45.5 s onward for 17 frames at timeline frame 57. This is a real call, verbatim shape. [V]
```json
{"projectId":"<pid>","dryRun":true,"ops":[
 {"op":"insert","mediaIds":["<voMediaId>"],"position":"0s","zIndex":0},
 {"op":"insert","mediaIds":["<clipMediaId>"],"position":"57f","sourceStart":"45.5s","duration":"17f","zIndex":1}]}
```
The description says "List inserts last; ripple "all" makes room", and use `overwrite:true` plus `zIndex` for a cutaway that replaces what is underneath. [V]
Resulting JSX in the user's project: `<Sequence from={0} durationInFrames={2648} layout="none"><Audio src="kino:…" style={{zIndex:0}}/></Sequence>`. [V]

## 4. Recipes (numbered calls)

**(a) New 4:3 project, import, lay clips on word timings.** Allow about 8–12 MCP calls.
1. `createProject {projectName:"<reel>", width:1440, height:1080, fps:30}` returns projectId. The user has made 1440×1080 at 30 fps projects before. [V]
   - If it fails with `Timeout waiting for txId`, call `listProjects` before retrying. Creating twice makes duplicates; this timeout appeared 8 times in history.
2. `openProject {targetProjectId}` or `getCurrentKinoContext {projectId}` returns mountDir.
3. `addMediaToKino {sources:[{type:"localFile",absolutePath:"C:/…/vo.mp3"}, …clips/stills], binName:"<reel> – media"}`. Allow up to 100 sources per call, use forward slashes, and keep a filename → mediaId map. Fonts (.otf/.ttf) are rejected. [V]
4. `getMediaAnalysisStatus {mediaId:vo}` until the transcript is ready. This is needed for captions and the effective transcript. For your own word timings, use the ElevenLabs alignment or `fal` speech-to-text instead. [V]
5. Place the clips. Choose either:
   - (A) One `timelineEdit` with every op: the VO at zIndex 0, then one insert per shot with `position:"<round(t*30)>f"`, `duration:"<n>f"`, an optional `sourceStart`, and `zIndex:1`. Run `dryRun:true` first. [V]
   - (B) **Recommended to save quota (the user's docu-reel pattern):** write `/App.tsx` in mountDir directly, one unrolled `<Sequence name from durationInFrames trimBefore layout="none">` per shot containing `<Video src="kino:id" muted objectFit="cover" style={{width:"100%",height:"100%"}}/>` or `<Img>`. Do not use `.map()` and do not add `<Composition>`. [V]
6. Add `muted` to every B-roll `<Video>` so only the VO plays. [V]
7. Verify with `timelineGet {window}`, then `getEffectiveTranscript {format:"json"}` (it should read as the VO only), then **one** `projectScreenshot` with up to 10 times. [V]
8. Captions, optionally: `timelineGet` to get the VO clipId, then `addCaptions {projectId, clipId}`, then restyle the returned JSON and component in mountDir. [V]

**(b) Hard cuts by default, transitions only where asked**
- Default to hard cuts with `crossfadeFrames: 0`. "Do not add polish [the reference] lacks", and "add transitions only when requested". [V]
- Options when a transition is wanted:
  1. **Crossfade or dip between two root-level clips.** Start the incoming Sequence N frames early on a higher zIndex and give its media `style={{opacity: interpolate(frame,[0,N],[0,1],CL)}}`, reading the frame inside the clip. [I]
  2. **A run of consecutive scenes.** Use `<TransitionSeries>` with `<TransitionSeries.Transition presentation={fade()|slide({direction})|wipe()|flip()|clockWipe()} timing={linearTiming({durationInFrames:15})|springTiming(...)}/>`. Each transition makes the total shorter by its length. Do not set `from` on its children. [V]
  3. **Flash or light leak over the cut without changing length.** Use `TransitionSeries.Overlay`, or a standalone Sequence at the cut holding `<Solid width height effects={[lightLeak({seed, hueShift, progress: interpolate(...)})]}/>`, at least 2 frames long. [V]
  4. **Whip or zoom-blur.** Ramp scale and blur, or `zoomBlur`/`advancedRadialBlur`, on the outgoing and incoming clips for 4–8 frames, and match any original duration. [V idea; I parameters]
- Verify with a short `exportVideo` range (`startFrame`/`endFrame`) around the cut. A still frame cannot prove motion. [V]

**(c) Real footage with audio (YouTube, podcast, interview) placed with an effect**
1. `youtubeResearch {topic:"<person> interview <subject>"}`. Present title, channel, duration, URL and license. Undeclared means "license undeclared"; a declared Creative Commons license is only the uploader's claim. [V]
2. Wait for the user to choose. Then call `downloadYouTubeVideo {url}` once per video. [V]
   - The whole file is downloaded and the call can run for 30–510 s.
   - It returns a mediaId with no extra import. Files land in `%USERPROFILE%\Videos\Kino\YouTube\`.
3. `getMediaAnalysisStatus`, then find the quote with `findMedia {text:"<exact words>", mediaIds:[id], details:true, context:2}` or `readVideo {mediaId, transcriptType:"segmented"}`. Confirm the picture with `lookAtFrames {mediaId, startTime, endTime, maxFrames:9}`. [V]
4. Make room in the VO: `timelineEdit {ops:[{op:"insertTime", at:"<t>s", duration:"<len>f"}, {op:"insert", mediaIds:[id], position:"<t>s", sourceStart:"<qStart>s", duration:"<len>f", zIndex:1}]}`. This keeps the clip's own audio. [V ops; I sequencing]
   - Media crossing `at` is split; graphics stretch.
5. Add the effect in JSX on that clip:
   - Push-in: `style={{scale: String(interpolate(frame,[from,from+len],[1,1.08],CL))}}`.
   - Vignette: `effects={[vignette(...)]}`, or `spotlight({center:[0.5,0.45], size:0.5, darkness:0.85})` from `kino`, or the user's `ReceiptVignette` overlay.
   - Grade: `colorCorrection({...})`.
   - [V patterns]
6. Check `getEffectiveTranscript {timeRange}` (the quote must be audible and complete) and `projectScreenshot` at 2–3 times. [V]
- No download by time range exists. To find a moment before downloading, the skill's `youtube-research/scripts/storyboard.py URL --start --end` builds storyboard contact sheets (needs uv and yt-dlp). [V]

**(d) Style reference and analysing a reference video**
1. Get the reference into Kino:
   - If it is a Kino project: `listProjects`, then `timelineGet {projectId:ref}` gives exact shot lengths.
   - If it is a file: `addMediaToKino localFile`.
   - If it is on YouTube: `downloadYouTubeVideo` after the user confirms.
   - [V]
2. `readVideo` for structure and speech timing, then `lookAtFrames {mediaId}` for a 9–16 frame survey. Use narrow ranges with `maxFrames:1` for titles. [V]
3. Measure rhythm: median shot length, range, title hold, time to first cut and B-roll fraction. Sample 16 frames across one 15–30 s speech segment. [V]
   - Shortcut: insert the reference into a scratch project and run `sceneEditDetect {targets:[clipId], dryRun:true}` to list its cuts. [I]
4. Write the findings into `style.ts` (palette, type, `shotMedianFrames`, `titleHoldFrames`, `crossfadeFrames`). [V]
5. After building, check `compareToReference {projectId, referenceMediaId, times, referenceOffset}` for the look, and `timelineGet` for rhythm: median within about 30%, title holds within about 1 s, no crossfades when the reference has none. [V]
- Stock and reference search: `searchArenaCorpus` (stills), `searchMoods {search:{type:"archives"}}` (Moving Image Archive), `youtubeResearch {creativeCommonsOnly:true}`, `visualSemanticSearch` (own library), and `fal`/`reapi` for paid generation. Kino has **no** Artlist or Pexels stock search. [V]

**(e) Export**
1. `exportVideo {projectId, outputDirectory:"C:\\Users\\Asus\\Downloads", exportName:"<unique>", container:"mp4", videoCodec:"h264", audioCodec:"aac"}` returns renderTaskId. [V]
   - The directory must already exist and be writable; a Temp folder failed. The name must be new, because existing files are refused.
2. Poll `getVideoExportTask {renderTaskId}` **sparingly**, since each poll costs a call and history shows 137 polls. Stop at `done` and read the output path. [V]
3. Master outside Kino. Exports come out around −23 LUFS and nothing in the render chain normalises loudness, so run ffmpeg `loudnorm` to −14 LUFS, TP −1.5, and re-measure. [V]
4. Use `exportProject {format:"resolve", operation:"preflight"}` and then `"download"` for an editable timeline. [V]

## 5. Limits, gotchas and don'ts

**Call budget**
- 100 calls a week on Free. [V]
- Batch work into few calls:
  - many ops in one `timelineEdit`;
  - up to 10 times per `projectScreenshot`;
  - up to 100 sources per `addMediaToKino`.
- Prefer mountDir file edits, which cost no calls. Skip the screenshot after timing-only edits. [V/I]

**Outcome-unknown errors**
- These have all occurred: `Timeout waiting for txId` (createProject, forkProject, addMediaToKino), "configuration changed while the tool was running", and "interrupted". [V]
- Check with `listProjects` or `findMedia` before retrying. Never blindly repeat a mutation.

**Downloads**
- `downloadYouTubeVideo` failed 9 times in history with `WinError 32 … being used by another process` at the merge step. [V]
- If YouTube blocks the network, do not install another downloader or retry right away. [V]

**Screenshots**
- Screenshots can time out (120 s) or come back black after an app restart. Retry, or check with `projectProfile`. [V]
- Components must use `useDelayRender()`, not the global `delayRender`, or frames come out blank. [V]

**Code rules** [V]
- Every clip is a `<Sequence layout="none">` with a literal `name`. Do not use `.map()` for clips.
- No `className` or Tailwind, no `package.json`, no `<Composition>`, no `public/` or `staticFile`.
- Use `<Img>`, not `<img>`.
- Do not wrap media in custom `{children}` components.

**Audio** [V]
- A `volume` above 1 switches to the WebAudio path, which can freeze when scrubbing.
- Volume *functions* are clamped in preview but not in export.
- Keep inline numeric values between 0 and 1.
- Kino-recorder Opus-in-MP4 files play silent; remux them to AAC.

**Media formats** [V]
- HEVC sources decode unreliably; transcode to H.264.
- Two overlapping videos that both carry `effects` chains can render the second one black.
- Do not use `crop*` props on a Sequence.

**Captions** [V]
- `addCaptions` needs a finished transcript.
- Never create a second caption JSON.
- The Sequence name must be the spoken words.

**Skill don'ts** [V]
- Do not change the A-roll when adding B-roll, and confirm the effective transcript is unchanged.
- Do not download before the user picks.
- Do not import thumbnails or watch pages.
- Do not run `fal`/`reapi` without `pricing`.
- Do not clone voices or faces without consent.
- Do not invent LUT, action or media ids.
- Do not trust a success response without re-reading.
- Have only one writer per project.

**Not supported or weak in Kino** [V unless marked]
- **Text and typography:** there is no native title or text op. All type is hand-written Remotion JSX. It is capable but code-only, and it needs fonts loaded and `fitText` for sizing.
- **Captions:** only the basic preset through `addCaptions`, plus 17 template styles. Word-level styling means editing code.
- **Missing timelineEdit operations:** transitions, keyframes, speed, effects, mute, opacity and position are all code-only.
- **Other gaps:**
  - no markers [I];
  - no reverse playback;
  - fps cannot change after creation;
  - no loudness normalisation, compressor or limiter;
  - ducking is manual volume keyframes;
  - no time-range YouTube download;
  - no stock-library search;
  - `url` imports are documented as images-only in one skill but as "direct media URL" in the live schema [I: test before relying on it].

## 6. Past use of Kino on this machine (data only)

- `agent-history.json` and `agent-sessions.json` hold only message fingerprints and chat → session ids: 16 chats from 2026-10-31 to 11-04.
- Call logs show the heaviest use of projectScreenshot (≈500), lookAtFrames (≈290), getVideoExportTask (137), getMediaFile (≈150), findMedia (≈100), downloadYouTubeVideo (41), addMediaToKino (≈39), exportVideo (28), templates (31) and timelineEdit (18).
- Projects in `Documents\KinoProjects\`:
  - edo reels at 1440×1080 / 30 fps: `VX6YzHUiiH` (Fei-Fei Li/AMD, with `HANDOVER.md`) and `r_A8blU2Y5` (NK hackers);
  - `fd726c76…` (Metromedia fork);
  - `t_w4l968bN` (AGI Money, 1920×1080 / 25 fps);
  - a QWR House Style project.
- The working pattern so far:
  1. ElevenLabs v4 VO through `fal`;
  2. YouTube receipts downloaded with `downloadYouTubeVideo`;
  3. the docu-reel `kino_build.mjs` writes `App.tsx`, `edo/kit.tsx` and `edo/pages.tsx` into mountDir;
  4. `addCaptions` plus a custom `MinimalCaptions`;
  5. SFX/music as keyframed `<Audio>`;
  6. export to Downloads, then `master.sh` to −14 LUFS;
  7. FX and edit chats coordinated through `sendPeerRequest`.
