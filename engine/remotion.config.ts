import {Config} from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(92);
Config.setOverwriteOutput(true);
// 8 GB laptop GPU / 16 GB RAM: keep parallel tabs modest, many OffthreadVideo layers are memory-hungry.
Config.setConcurrency(4);
Config.setChromiumOpenGlRenderer('angle');
