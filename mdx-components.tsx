import type { AnchorHTMLAttributes } from "react";
import type { MDXComponents } from "mdx/types";
import CodeBlock from "@/components/code-block";
import Figure from "@/components/figure";
import Callout from "@/components/callout";
import ScreenshotTabs from "@/components/screenshot-tabs";
import CaseSection from "@/components/case-section";
import EngineeringCard from "@/components/engineering-card";
import WalkthroughVideo from "@/components/walkthrough-video";
import ArchitectureDiagram from "@/components/architecture-diagram";
import SchemaMap from "@/components/schema-map";

function MdxLink({ href = "", ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  if (href.startsWith("http")) {
    return <a href={href} target="_blank" rel="noopener noreferrer" {...props} />;
  }
  return <a href={href} {...props} />;
}

const components: MDXComponents = {
  pre: CodeBlock,
  a: MdxLink,
  Figure,
  Callout,
  ScreenshotTabs,
  CaseSection,
  EngineeringCard,
  WalkthroughVideo,
  ArchitectureDiagram,
  SchemaMap,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
