import React, { useEffect, useState } from 'react';
import { fetchPost, formatDate } from '../lib/posts';
import { PageHead, Back } from '../components/Rows';
import styles from '../components/Site.module.css';

const Post = ({ slug }) => {
  const [post, setPost] = useState(undefined);

  useEffect(() => {
    setPost(undefined);
    fetchPost(slug)
      .then(setPost)
      .catch(() => setPost(null));
  }, [slug]);

  useEffect(() => {
    if (post) document.title = `${post.title} — Rohit Bommisetti`;
  }, [post]);

  if (post === undefined) return null;

  return (
    <>
      {post ? (
        <article>
          <PageHead
            title={
              <>
                {post.title}
                {post.draft && <span className={styles.draftBadge}>Draft</span>}
              </>
            }
            aside={formatDate(post.date)}
          />
          <div className={styles.in} style={{ '--i': 2 }}>
            {post.cover && <img className={styles.cover} src={post.cover} alt="" />}
            <div className={styles.prose} dangerouslySetInnerHTML={{ __html: post.html }} />
          </div>
        </article>
      ) : (
        <PageHead title="This post doesn't exist." />
      )}
      <Back to="/writing" label="← Writing" i={3} />
    </>
  );
};

export default Post;
