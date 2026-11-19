import { Sequence, interpolate, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";

// edo subtitles: Inter 500 stands in for SF Pro Text Medium. Mid-frame, wrapped at ~42% width,
// each word fades up in 3 frames in its final place; one key word/name wipes into a #F2F2F2 box.
const { fontFamily } = loadFont("normal", { weights: ["500"], subsets: ["latin"] });

const FADE = 3;
const WIPE = 5;

const KeyBox = ({ text, from, frame }) => {
  const p = interpolate(frame, [from, from + WIPE], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <span style={{ position: "relative", display: "inline-block", whiteSpace: "nowrap", padding: "0 8px", margin: "0 -8px" }}>
			<span style={{ opacity: interpolate(frame, [from, from + FADE], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>{text}</span>
			<span style={{
      position: "absolute",
      inset: "-2px 0",
      padding: "2px 8px",
      background: "#F2F2F2",
      color: "#000000",
      borderRadius: 1,
      textShadow: "none",
      clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`
    }}>{text}</span>
		</span>;
};

const MinimalCaptionWord = ({
  segment
}) => {
  const frame = useCurrentFrame();
  const words = segment.words;
  if (words.length === 0) return null;
  const key = segment.key;
  const parts = [];
  for (let i = 0; i < words.length; i++) {
    if (key && i === key[0]) {
      const group = words.slice(key[0], key[1] + 1);
      parts.push(<KeyBox key={i} text={group.map(w => w.text).join(" ")} from={group[0].from} frame={frame} />);
      i = key[1];
    } else {
      parts.push(<span key={i} style={{ opacity: interpolate(frame, [words[i].from, words[i].from + FADE], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>{words[i].text}</span>);
    }
    if (i < words.length - 1) parts.push(" ");
  }
  return <div style={{
    position: "absolute",
    left: "50%",
    top: "50%",
    zIndex: segment.zIndex,
    boxSizing: "border-box",
    width: "42%",
    color: "#ffffff",
    fontFamily,
    fontSize: 52,
    fontWeight: 500,
    lineHeight: 1.22,
    letterSpacing: "-0.005em",
    textAlign: "center",
    textWrap: "balance",
    textShadow: "0 1px 2px rgba(0,0,0,0.55)",
    transform: "translate(-50%, -50%)",
    ...segment.style
  }}>{parts}</div>;
};

export const MinimalCaptions = ({
  transcript
}) => <>{transcript.segments.map(captionSegment => <Sequence key={captionSegment.id} name={captionSegment.words.map(word => word.text).join(" ")} from={captionSegment.from} durationInFrames={captionSegment.durationInFrames} layout="none"><MinimalCaptionWord segment={captionSegment}></MinimalCaptionWord></Sequence>)}</>;
