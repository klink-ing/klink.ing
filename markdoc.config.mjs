// markdoc.config.mjs
import { Markdoc, component, defineMarkdocConfig } from "@astrojs/markdoc/config";
import { baseConfig } from "./src/lib/resume/markdoc-base.ts";

export default defineMarkdocConfig({
  ...baseConfig,
  tags: {
    intro: {
      ...baseConfig.tags.intro,
      render: component("./src/components/resume/Intro.astro"),
    },
    stint: {
      ...baseConfig.tags.stint,
      render: component("./src/components/resume/Stint.astro"),
    },
    skillsSection: {
      ...baseConfig.tags.skillsSection,
      render: component("./src/components/resume/SkillsSection.astro"),
    },
    pageBreak: {
      ...baseConfig.tags.pageBreak,
      render: component("./src/components/resume/PageBreak.astro"),
    },
    nobreak: {
      ...baseConfig.tags.nobreak,
      render: component("./src/components/resume/NoBreak.astro"),
    },
    printColumns: {
      ...baseConfig.tags.printColumns,
      render: component("./src/components/resume/PrintColumns.astro"),
    },
    printColumn: {
      ...baseConfig.tags.printColumn,
      render: component("./src/components/resume/PrintColumn.astro"),
    },
  },
  nodes: {
    text: baseConfig.nodes.text,
    list: {
      ...baseConfig.nodes.list,
      render: component("./src/components/resume/List.astro"),
    },
    link: {
      ...Markdoc.nodes.link,
      render: component("./src/components/resume/Link.astro"),
    },
    // heading falls through to native <h1>/<h2>/<h3>/...
  },
});
