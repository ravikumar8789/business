import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { demos, findDemo, loadDemoHtml } from "@/lib/demos";

export const dynamicParams = false;

export function generateStaticParams() {
  return demos.filter((d) => !d.custom).map((d) => ({ slug: d.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const demo = findDemo(slug);
  return demo ? { title: `${demo.name} demo site` } : {};
}

export default async function DemoPage({ params }: Props) {
  const { slug } = await params;
  const demo = findDemo(slug);
  if (!demo || demo.custom) notFound();
  // Each demo is a finished one-page design kept as HTML in content/demos.
  const { css, body, fonts } = loadDemoHtml(demo.slug);
  return (
    <>
      {fonts.map((href) => (
        <link key={href} rel="stylesheet" href={href} precedence="default" />
      ))}
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div dangerouslySetInnerHTML={{ __html: body }} />
    </>
  );
}
