import { Fragment } from "react";

type HeroTitleLinesProps = {
  lines: string[];
  highlight: string;
  emphasis: string;
  highlightClassName: string;
  emphasisClassName: string;
};

export function HeroTitleLines({
  lines,
  highlight,
  emphasis,
  highlightClassName,
  emphasisClassName,
}: HeroTitleLinesProps) {
  const accents = [
    { word: highlight, className: highlightClassName, tag: "span" as const },
    { word: emphasis, className: emphasisClassName, tag: "em" as const },
  ];

  return lines.map((line, lineIndex) => {
    const segments: { text: string; accent?: (typeof accents)[number] }[] = [];
    let rest = line;

    while (rest) {
      let best: { index: number; accent: (typeof accents)[number] } | null = null;

      for (const accent of accents) {
        const index = rest.indexOf(accent.word);
        if (index !== -1 && (!best || index < best.index)) {
          best = { index, accent };
        }
      }

      if (!best) {
        segments.push({ text: rest });
        break;
      }

      if (best.index > 0) segments.push({ text: rest.slice(0, best.index) });
      segments.push({ text: best.accent.word, accent: best.accent });
      rest = rest.slice(best.index + best.accent.word.length);
    }

    return (
      <Fragment key={line}>
        {lineIndex > 0 && <br />}
        {segments.map((segment, segmentIndex) => {
          if (!segment.accent) return segment.text;
          const Tag = segment.accent.tag;
          return (
            <Tag key={segmentIndex} className={segment.accent.className}>
              {segment.text}
            </Tag>
          );
        })}
      </Fragment>
    );
  });
}
