import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// Make scrollable display equations keyboard-focusable.
function rehypeFocusableMath() {
  const walk = (node) => {
    if (node.type === 'element') {
      const cls = node.properties?.className;
      if (Array.isArray(cls) && cls.includes('katex-display')) {
        node.properties.tabIndex = 0;
        node.properties.role = 'group';
        node.properties.ariaLabel = 'Equation';
      }
    }
    node.children?.forEach(walk);
  };
  return (tree) => walk(tree);
}

export default defineConfig({
  site: 'https://krisnaananta77-ops.github.io',
  base: '/krisna-archieve',
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex, rehypeFocusableMath],
  },
});
