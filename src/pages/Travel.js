import React from 'react';
import travel from '../data/travel';
import { Section, Row, PageHead, Back } from '../components/Rows';
import styles from '../components/Site.module.css';

const Travel = () => (
  <>
    <PageHead title="Travel" />
    <div className={styles.work}>
      {travel.map((group, i) => (
        <Section key={group.year} label={group.year} i={i + 2}>
          {group.trips.map((trip) => (
            <Row
              key={trip.place}
              name={trip.place}
              note={trip.note ? `${trip.where}. ${trip.note}` : trip.where}
              when={trip.when}
            />
          ))}
        </Section>
      ))}
    </div>
    <Back i={travel.length + 2} />
  </>
);

export default Travel;
