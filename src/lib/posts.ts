import MarkdownIt from 'markdown-it';
import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

// Marker left in a post where Maria's own text ends and unvalidated text
// begins. A post that still contains it must not go live.
const REVIEW_MARKER = 'PENDIENTE DE REVISIÓN';

interface Article {
  slug: string;
  body: string;
  title: string;
  tag: string;
  description: string;
  service: string;
  seoTitle: string;
  date: string;
  updatedDate: string | null;
}

// Only the development workflow generates this file. Empty means every post was withdrawn.
const feeds = import.meta.glob<Article[]>('../data/blog.generated.json', { eager: true, import: 'default' });
const feed = Object.values(feeds)[0];
const markdown = new MarkdownIt({ html: false }).disable('image');

function managedPost(post: Article): Post {
  const { slug, body, title, tag, description, service, seoTitle, date, updatedDate } = post;
  return {
    id: slug, collection: 'blog', body,
    data: { title, tag, description, draft: false, service: service || undefined,
      seoTitle: seoTitle || undefined, pubDate: new Date(date),
      updatedDate: updatedDate ? new Date(updatedDate) : undefined },
    rendered: { html: markdown.render(body), metadata: { imagePaths: [] } },
  };
}

/** Keep the link text until its destination is published again. */
export function unlinkDrafts(html: string, published: Set<string>): string {
  return html.replace(/<a\s[^>]*href="\/blog\/([^/"?#]+)\/?(?:[?#][^"]*)?"[^>]*>([\s\S]*?)<\/a>/g,
    (link, slug, text) => published.has(slug) ? link : text);
}

/** Published posts, newest first. Drafts are left out everywhere. */
export async function getPublishedPosts(): Promise<Post[]> {
  const posts = feed ? feed.map(managedPost) : await getCollection('blog', ({ data }) => !data.draft);
  for (const post of posts) {
    if (post.body?.includes(REVIEW_MARKER))
      throw new Error(
        `Post "${post.id}" still contains "${REVIEW_MARKER}". Validate it or set draft: true.`
      );
  }
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
