import React from 'react';
import books, { lastUpdated } from '../data/books';
import { Section, Row, Back } from '../components/Rows';
import styles from '../components/Site.module.css';

const Bookshelf = () => (
  <>
    <div className={styles.work}>
      <Section label="Bookshelf" as="h1">
        {books.map((book) => (
          <Row key={book.title} name={book.title} note={book.author} />
        ))}
      </Section>
    </div>
    <Back i={3} aside={`Last updated ${lastUpdated}`} />
  </>
);

export default Bookshelf;
