import Link from 'next/link';
import { isRetiredHomeTag } from '../../lib/blogTagUrl';
import { t } from '../t8/cx';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  mainImage: string;
  category: string;
  categoryColor?: string | null;
  createdAt: string;
  tags: string[];
  slug: string;
  published: boolean;
  authorName: string;
  authorEmail: string;
  views: number;
  likes: number;
  metaTitle: string;
  metaDesc: string;
  updatedAt: string;
}

interface BlogCardProps {
  post: BlogPost;
  index?: number;
}

export default function BlogCard({ post, index = 0 }: BlogCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('he-IL', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };
  const tags = (post.tags || []).filter((tag) => !isRetiredHomeTag(tag)).slice(0, 3);

  return (
    <Link href={`/blog/${post.slug}`} className={t('m bm8')}>
      <span className={t('dt')}>
        {formatDate(post.createdAt)}
        {post.authorName ? <span className={t('by8')}> · על ידי {post.authorName}</span> : null}
      </span>
      <span className={t('mc', `c${index % 3}`)}>{post.category}</span>
      <div className={t('tt')}>
        <h3 className={t('mt3')}>{post.title}</h3>
        {post.excerpt ? <small>{post.excerpt}</small> : null}
        {tags.length > 0 ? (
          <span className={t('tg8')}>
            {tags.map((tag, i) => (
              <span key={i}>{tag}</span>
            ))}
          </span>
        ) : null}
      </div>
      <span className={t('go')} aria-hidden="true">
        ←
      </span>
    </Link>
  );
}
