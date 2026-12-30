import React, { useEffect, useState } from 'react';
import { fetchPosts, readPosts } from '../lib/posts';
import { Posts } from '../components/Rows';
import styles from '../components/Site.module.css';

const Writing = () => {
  const [posts, setPosts] = useState(readPosts);

  useEffect(() => {
    fetchPosts().then(setPosts).catch(() => setPosts([]));
  }, []);

  return (
    <div className={`${styles.page} ${styles.inner}`}>
      <h1>Writing</h1>
      {posts && <Posts posts={posts} />}
    </div>
  );
};

export default Writing;
