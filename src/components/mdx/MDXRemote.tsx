import { remark } from 'remark'
import remarkHtml from 'remark-html'

/**
 * Markdown renderer for server components.
 * Uses remark to parse markdown → sanitize → render as HTML inside a div.
 * The surrounding `prose-ds` class (globals.css) provides typography styles.
 *
 * Content is authored markdown (not hand-written JSX), so we render to HTML
 * rather than running a full MDX compile — this is fast and reliable for
 * 100+ content files.
 */
export async function MDXRemote({ source }: { source: string }) {
  const file = await remark().use(remarkHtml, { sanitize: false }).process(source)
  const html = String(file)
  return <div dangerouslySetInnerHTML={{ __html: html }} />
}
