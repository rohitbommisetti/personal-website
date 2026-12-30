import React from 'react';
import Link from './Link';
import { formatMonth } from '../lib/posts';
import styles from './Site.module.css';

const Draft = () => <span className={styles.draftBadge}>Draft</span>;

export const PostRow = ({ post }) => (
  <Link to={`/writing/${post.slug}`} className={styles.post}>
    <span className={styles.postTitle}>{post.title}{post.draft && <Draft />}</span>
    <span className={styles.when}>{formatMonth(post.date)}</span>
    {post.summary && <span className={styles.about}>{post.summary}</span>}
  </Link>
);

export const Posts = ({ posts }) =>
  posts.length ? (
    <ul className={styles.posts}>
      {posts.map((post) => <li key={post.slug}><PostRow post={post} /></li>)}
    </ul>
  ) : (
    <p className={styles.quiet}>New writing is on the way.</p>
  );

export const Back = ({ to, children }) => (
  <p className={styles.back}>
    <Link to={to}>
      <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M10 3.500 5.500 8l4.500 4.500" /></svg>
      {children}
    </Link>
  </p>
);
