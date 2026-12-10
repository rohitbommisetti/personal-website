import React, { useEffect, useState } from 'react';
import profile from '../data/profile';
import books from '../data/books';
import travel from '../data/travel';
import { fetchPosts, formatMonth } from '../lib/posts';
import { Section, Row } from '../components/Rows';
import styles from '../components/Site.module.css';

const tripCount = travel.reduce((n, group) => n + group.trips.length, 0);

const pages = [
  { name: 'Bookshelf', to: '/bookshelf', note: 'books I recommend', when: `${books.length}` },
  { name: 'Travel', to: '/travel', note: 'places I’ve been', when: `${tripCount}` },
];

const Draft = () => <span className={styles.draftBadge}>Draft</span>;

const Home = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetchPosts()
      .then(setPosts)
      .catch(() => setPosts([]));
  }, []);

  return (
    <>
      <div className={`${styles.bio} ${styles.in}`} style={{ '--i': 1 }}>
        {profile.bio.map((paragraph, i) => (
          <p key={i}>
            {paragraph.map((piece, j) =>
              typeof piece === 'string' ? piece : <a key={j} href={piece.href}>{piece.text}</a>
            )}
          </p>
        ))}
      </div>

      <div className={styles.work}>
        <Section label="Writing" to="/writing" i={2}>
          {posts.length === 0 && <Row name={<span className={styles.note}>New writing is on the way.</span>} />}
          {posts.slice(0, 4).map((post) => (
            <Row
              key={post.slug}
              name={post.title}
              to={`/writing/${post.slug}`}
              when={formatMonth(post.date)}
              badge={post.draft && <Draft />}
            />
          ))}
          {posts.length > 4 && <Row name={<span className={styles.more}>All writing</span>} to="/writing" />}
        </Section>

        <Section label="Collections" i={3}>
          {pages.map((page) => (
            <Row key={page.to} {...page} />
          ))}
        </Section>

        <Section label="Elsewhere" i={4}>
          <Row name="X" note="@rohitbommisetti" href="https://twitter.com/rohitbommisetti" />
          <Row name="LinkedIn" note="rohitbommisetti" href="https://www.linkedin.com/in/rohitbommisetti" />
        </Section>
      </div>
    </>
  );
};

export default Home;
