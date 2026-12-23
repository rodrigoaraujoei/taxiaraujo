import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'

type Node = { type?: string; text?: string; children?: Node[] }

const isEmpty = (node: Node): boolean =>
  node.type === 'paragraph' &&
  (node.children ?? []).every(
    (c) => c.type === 'linebreak' || (c.type === 'text' && !(c.text ?? '').trim()),
  )

/**
 * Drops empty paragraphs from rich text. Pasting text with blank lines between paragraphs into
 * the admin editor creates them, and on the site they show as an extra gap.
 */
export const withoutEmptyParagraphs = (data: SerializedEditorState): SerializedEditorState => ({
  ...data,
  root: {
    ...data.root,
    children: (data.root.children as Node[]).filter(
      (n) => !isEmpty(n),
    ) as SerializedEditorState['root']['children'],
  },
})
