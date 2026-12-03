import type { SxProps, Theme } from '@mui/material/styles';
import ContentCard from '@/components/common/ContentCard';
import { blogHref } from '@/lib/blogs';
import type { BlogSummary } from '@/lib/blogTypes';

type Props = {
  blog: BlogSummary;
  categoryLabel?: string;
  dateLabel: string;
  linkLabel: string;
};

// Reserves title lines (1.2em each) per screen width so summaries start on the same row; narrow cards need 3-4 lines
const titleSx: SxProps<Theme> = {
  minHeight: 0,
  '@media (min-width: 600px)': { minHeight: '4.8em' },
  '@media (min-width: 900px)': { minHeight: '2.4em' },
  '@media (min-width: 1100px)': { minHeight: '3.6em' },
  '@media (min-width: 1360px)': { minHeight: '2.4em' },
};

// Figma "All Blogs" card: the same card design as the Events page, with the blog's location as the tag.
// Read More opens the blog's page or the external article (new tab); a blog with neither has no link
export default function BlogCard({ blog, categoryLabel, dateLabel, linkLabel }: Props) {
  return (
    <ContentCard
      image={blog.coverImage}
      imageAlt={blog.imageAlt}
      category={categoryLabel}
      date={dateLabel}
      dateTime={blog.date}
      title={blog.title}
      summary={blog.summary}
      tag={blog.location}
      linkLabel={linkLabel}
      href={blogHref(blog)}
      titleSx={titleSx}
      imageAspectRatio="377 / 196"
    />
  );
}
