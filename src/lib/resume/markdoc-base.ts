// src/lib/resume/markdoc-base.ts
import Markdoc, { type Config, type Node } from "@markdoc/markdoc";

const addListAttributes = (node: Node, attrs: Record<string, unknown>): void => {
  if (!node.children.length) {
    return;
  }
  node.children.forEach((child) => {
    if (child.type === "list") {
      child.attributes = { ...child.attributes, ...attrs };
      return;
    }
    addListAttributes(child, attrs);
  });
};

// Words joined by hyphens ("real-time") or an en dash ("1–2"). Browsers may
// break a line after either character, so each match is kept on one line.
const JOINED_WORD = /[\p{L}\p{N}]+(?:[-–][\p{L}\p{N}]+)+/gu;

// A plain <span>, not the NoBreak tag: Astro only loads a tag's component when
// the document uses that tag, so the transform can't rely on it being there.
const wrapJoinedWords = (content: string) => {
  const parts: (string | InstanceType<typeof Markdoc.Tag>)[] = [];
  let last = 0;
  for (const match of content.matchAll(JOINED_WORD)) {
    if (match.index > last) {
      parts.push(content.slice(last, match.index));
    }
    parts.push(new Markdoc.Tag("span", { style: "white-space: nowrap" }, [match[0]]));
    last = match.index + match[0].length;
  }
  if (parts.length === 0) {
    return content;
  }
  if (last < content.length) {
    parts.push(content.slice(last));
  }
  return parts;
};

export const baseConfig: Config = {
  tags: {
    intro: { render: "Intro", attributes: {} },
    stint: {
      render: "Stint",
      attributes: {
        title: { type: String, required: true },
        start: { type: String },
        end: { type: String },
        location: { type: String, required: true },
        organization: { type: String, required: true },
        url: { type: String },
        pageBreak: { type: Boolean },
      },
    },
    skillsSection: {
      render: "SkillsSection",
      attributes: {},
      transform(node, config) {
        addListAttributes(node, { listType: "compact" });
        const attributes = node.transformAttributes(config);
        const children = node.transformChildren(config);
        const tag = (config.tags?.skillsSection?.render ?? "SkillsSection") as string;
        return new Markdoc.Tag(tag, attributes, children);
      },
    },
    pageBreak: { render: "PageBreak", attributes: {}, selfClosing: true },
    nobreak: { render: "NoBreak", attributes: {} },
    // Side by side in print, stacked on screen. Text renderers pass through.
    printColumns: { render: "PrintColumns", attributes: {} },
    printColumn: { render: "PrintColumn", attributes: {} },
  },
  nodes: {
    text: {
      ...Markdoc.nodes.text,
      transform(node) {
        return wrapJoinedWords(node.attributes.content as string);
      },
    },
    list: {
      render: "List",
      attributes: {
        ordered: { type: Boolean },
        marker: { type: String },
        listType: { type: String },
      },
    },
  },
};
