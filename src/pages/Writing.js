import React, { useEffect, useState } from 'react';
import { fetchPosts, formatMonth } from '../lib/posts';
import { Section, Row, Back } from '../components/Rows';
import styles from '../components/Site.module.css';

const Writing = () => {
  const [posts, setPosts] = useState(null);

  useEffect(() => {
    fetchPosts()
      .then(setPosts)
      .catch(() => setPosts([]));
  }, []);

  if (posts === null) return null;

  return (
    <>
      <div className={styles.work}>
        <Section label="Writing" as="h1">
          {posts.length ? (
            posts.map((post) => (
              <Row
                key={post.slug}
                name={post.title}
                to={`/writing/${post.slug}`}
                when={formatMonth(post.date)}
                badge={post.draft && <span className={styles.draftBadge}>Draft</span>}
              />
            ))
          ) : (
            <Row name={<span className={styles.note}>New writing is on the way.</span>} />
          )}
        </Section>
      </div>
      <Back i={3} />
    </>
  );
};

export default Writing;
