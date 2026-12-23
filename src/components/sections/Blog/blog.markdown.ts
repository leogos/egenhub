export type BlogBlock =
  | { type: "h2"; text: string; id?: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] };

const headingPattern = /^(.*?)(?:\s*\{#([\w-]+)\})?$/;

export function parseBlogMarkdown(source: string): BlogBlock[] {
  const blocks: BlogBlock[] = [];
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  let paragraph: string[] = [];
  let list: { type: "ul" | "ol"; items: string[] } | null = null;

  const flushParagraph = () => {
    if (paragraph.length) {
      blocks.push({ type: "p", text: paragraph.join(" ") });
      paragraph = [];
    }
  };

  const flushList = () => {
    if (list) {
      blocks.push(list);
      list = null;
    }
  };

  lines.forEach((line) => {
    const trimmed = line.trim();

    if (!trimmed) {
      flushParagraph();
      flushList();
      return;
    }

    if (trimmed.startsWith("### ")) {
      flushParagraph();
      flushList();
      blocks.push({ type: "h3", text: trimmed.slice(4) });
      return;
    }

    if (trimmed.startsWith("## ")) {
      flushParagraph();
      flushList();
      const match = trimmed.slice(3).match(headingPattern);
      blocks.push({
        type: "h2",
        text: match?.[1] ?? trimmed.slice(3),
        id: match?.[2],
      });
      return;
    }

    const bullet = trimmed.match(/^- (.*)$/);
    const numbered = trimmed.match(/^\d+\. (.*)$/);
    const item = bullet ?? numbered;

    if (item) {
      flushParagraph();
      const type = bullet ? "ul" : "ol";

      if (list && list.type !== type) flushList();

      if (!list) list = { type, items: [] };

      list.items.push(item[1]);
      return;
    }

    flushList();
    paragraph.push(trimmed);
  });

  flushParagraph();
  flushList();

  return blocks;
}

export type BlogInline =
  | { type: "text"; text: string }
  | { type: "strong"; text: string }
  | { type: "em"; text: string }
  | { type: "link"; text: string; href: string };

const inlinePattern =
  /\*\*(.+?)\*\*|\*([^*]+)\*|<a href="(https:\/\/www\.pinarolsen\.com)" rel="noopener">([^<]+)<\/a>|\[([^\]]+)\]\(([^)\s]+)\)/g;

export function parseBlogInline(source: string): BlogInline[] {
  const nodes: BlogInline[] = [];
  let lastIndex = 0;

  for (const match of source.matchAll(inlinePattern)) {
    const index = match.index ?? 0;

    if (index > lastIndex) {
      nodes.push({ type: "text", text: source.slice(lastIndex, index) });
    }

    if (match[1] !== undefined) {
      nodes.push({ type: "strong", text: match[1] });
    } else if (match[2] !== undefined) {
      nodes.push({ type: "em", text: match[2] });
    } else if (match[3] !== undefined) {
      nodes.push({ type: "link", text: match[4], href: match[3] });
    } else {
      nodes.push({ type: "link", text: match[5], href: match[6] });
    }

    lastIndex = index + match[0].length;
  }

  if (lastIndex < source.length) {
    nodes.push({ type: "text", text: source.slice(lastIndex) });
  }

  return nodes;
}
