import React, { useEffect, useState } from 'react';
import { fetchPost, formatDate, readPost } from '../lib/posts';
import Contents from '../components/Contents';
import { Back } from '../components/Rows';
import styles from '../components/Site.module.css';

const Post = ({ slug }) => {
  const [post, setPost] = useState(() => readPost(slug));

  useEffect(() => {
    fetchPost(slug).then(setPost).catch(() => setPost(null));
  }, [slug]);

  useEffect(() => {
    if (post) document.title = `${post.title} — Rohit Bommisetti`;
  }, [post]);

  if (post === undefined) return null;
  if (!post) {
    return (
      <div className={`${styles.page} ${styles.inner}`}>
        <Back to="/writing">Writing</Back>
        <h1>This post doesn’t exist.</h1>
      </div>
    );
  }

  return (
    <article className={`${styles.page} ${styles.inner} ${styles.article}`}>
      {post.headings.length > 2 && <Contents places={post.headings} />}
      <Back to="/writing">Writing</Back>
      <h1>{post.title}{post.draft && <span className={styles.draftBadge}>Draft</span>}</h1>
      <p className={styles.when}>{formatDate(post.date)}{post.minutes ? `, ${post.minutes} min` : ''}</p>
      {post.cover && <img className={styles.coverImage} src={post.cover} alt="" width="1800" height="1013" />}
      <div className={styles.prose} dangerouslySetInnerHTML={{ __html: post.html }} />
    </article>
  );
};

export default Post;
