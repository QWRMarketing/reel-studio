Footage research job for a new Kino project. Please do the work end to end.

PROJECT: "The memory makers (edo)", projectId 0XkGPTcroc (1440x1080, 30 fps). A 98-second faceless Instagram explainer in the @edo.growth style: Samsung, SK hynix and Micron make 87% of the world's memory, pleaded guilty to DRAM price fixing in 2005 (Micron cooperated), and in 2026 the AI boom (HBM) made regular memory scarce and their profits huge; this week the AI trade cracked (5 Nov: Micron -17%; 6 Nov: Kospi halted 20 minutes).
Script and per-line visual wants: reels/ai-bubble/02-script/SCRIPT.md and beats.json (same folder). Shot timings: reels/ai-bubble/04-visuals/shotlist.json.

DO NOT edit this project's timeline or source files (I generate App.tsx from my own files). Only FIND and IMPORT footage into a bin named "memory-makers footage".

FIND real footage from the net (YouTube via youtubeResearch + downloadYouTubeVideo, Kino Moods / Moving Image Archive, Are.na), best first:
1. Official company footage: Samsung / SK hynix / Micron memory fabs, cleanrooms, HBM stacking, wafers, HQ signs and exteriors, executives on stage (their official YouTube channels and newsrooms). 6 to 10 usable moments.
2. AI data-center halls and AI servers with memory stacks (Nvidia / Microsoft / Google official b-roll). 2 to 4 moments.
3. This week's market crash: 5-6 Nov 2026 selloff news coverage (CNBC, Bloomberg, Reuters, Yahoo Finance) and the Korea Kospi circuit breaker on 6 Nov (Arirang, YTN, KBS, Yonhap). 3 to 5 moments with red screens or boards.
4. Late-1990s PCs and offices (iMac G3, Dell/Compaq/HP towers, CRT monitors): period ads or archive film (Moving Image Archive / Internet Archive). 2 to 4 moments.
5. Consumer side: RAM sticks being installed, PC building, people buying phones or laptops, price tags (Creative Commons or channel b-roll). 2 to 4 moments.
6. Archive/generic: courtroom, gavel, prison corridor, money counting. 1 to 2 each.

RULES: at most about 30 Kino tool calls in total (our team has a 100/week MCP limit). At most 10 downloadYouTubeVideo calls; download only official company channels, news outlets, Creative Commons, or archive films. NO movies or TV shows (those are handled separately). No fal or reapi generation. Use lookAtFrames to choose exact in/out points (0.5 to 2.5 s moments, no burned-in subtitles or big watermarks in the frame centre, one subject per frame when it is a person).

OUTPUT: write a JSON array to reels/ai-bubble/04-visuals/kino-agent-picks.json, one object per usable moment: {"need": 1-6, "mediaId", "title", "sourceUrl", "channel", "in": seconds, "out": seconds, "onScreen": "what is visible", "licence": "official/news/CC/archive", "fitsLine": "which script line it fits"}. Then reply here with a short summary (how many moments per need, anything you could not find).
