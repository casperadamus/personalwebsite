import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { formatDate, visiblePosts, Markdown } from '../lib';

export function BlogIndex() {
  const posts = visiblePosts();

  // group by year, like an archive
  const years = [];
  posts.forEach((p) => {
    const y = (p.date || '').slice(0, 4) || 'undated';
    const g = years.find((x) => x.year === y);
    g ? g.posts.push(p) : years.push({ year: y, posts: [p] });
  });

  return (
    <>
      {posts.length === 0 && <p className="muted">Nothing here yet.</p>}
      {years.map(({ year, posts: list }) => (
        <section key={year}>
          <h2 className="section">{year}</h2>
          <ul className="items">
            {list.map((p) => (
              <li key={p.slug}>
                <div className="item-head">
                  <span>
                    <Link to={`/blog/${p.slug}`}>{p.title.toLowerCase()}</Link>
                    {p.draft && <span className="faint"> (draft)</span>}
                  </span>
                  <span className="item-date">{formatDate(p.date)}</span>
                </div>
                {p.summary && <p>{p.summary}</p>}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}

export function BlogPost() {
  const { slug } = useParams();
  const post = visiblePosts().find((p) => p.slug === slug);

  if (!post) {
    return (
      <p className="muted">
        That post doesn't exist. <Link to="/blog">Back to all posts</Link>.
      </p>
    );
  }

  return (
    <article>
      <h2 className="post-title">{post.title}</h2>
      <p className="faint post-meta">
        {formatDate(post.date)}
        {post.draft && ' · draft (only visible locally)'}
      </p>
      <Markdown source={post.body} />
      <p className="more"><Link to="/blog">← all posts</Link></p>
    </article>
  );
}
