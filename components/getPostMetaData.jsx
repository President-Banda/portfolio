import fs from 'fs';
import matter from 'gray-matter';

const postFolder = 'posts/aws/';

const deriveCategory = (title = '', slug = '') => {
  const t = (title + ' ' + slug).toLowerCase();
  if (t.includes('machine learning') || t.includes('ai_vs') || t.includes('ai vs') || t.includes('deep learning')) return 'ML & AI';
  if (t.includes('cloudformation') || t.includes('infrastructure') || t.includes('terraform')) return 'Infrastructure';
  if (t.includes('what is') || t.includes('introduction') || t.includes('what_is')) return 'Fundamentals';
  return 'AWS';
};

const readTime = (content = '') => {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
};

export function getPost(slug) {
  if (!/^[a-z0-9_-]+$/i.test(slug)) return null;
  const file = `${postFolder}${slug}.md`;
  if (!fs.existsSync(file)) return null;
  const { data, content } = matter(fs.readFileSync(file, 'utf8'));
  const cover = content.match(/!\[[^\]]*\]\((\/images\/blog\/[^\s)]+)\)/)?.[1];

  return {
    title:    data.title    ?? slug,
    date:     data.date     ?? '',
    subtitle: data.subtitle ?? '',
    category: data.category ?? deriveCategory(data.title, slug),
    readTime: readTime(content),
    cover,
    slug,
    content,
  };
}

const getPostMetaData = () => {
  const posts = fs.readdirSync(postFolder)
    .filter(name => name.endsWith('.md'))
    .map(name => getPost(name.slice(0, -3)))
    .filter(Boolean)
    .map(({ content, ...metadata }) => metadata);
  return posts.sort((a, b) => (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0));
};

export default getPostMetaData;
