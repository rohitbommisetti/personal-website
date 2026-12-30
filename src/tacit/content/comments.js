// The comments that open from dotted words in the copy: [the words](comment:name).
//
// Each has either `items`, set side by side when there's room, or a `photo`. `width` is the widest it
// gets, and `room` is about how tall it is then, which decides whether it opens above or below.
// Everything here is already public. Checked 29 December 2026; sources are beside each entry.

const comments = {
  companies: {
    width: 540,
    room: 260,
    items: [
      {
        // "more than 200 professionals": wealthprofessional.ca, 21 April 2026, on buying Meradia.
        // The rest: investmentnews.com/ria-news/f2-strategies/262463
        name: 'F2 Strategy',
        site: 'f2strategy.com',
        link: 'https://f2strategy.com',
        figure: '200+',
        unit: 'people',
        about: 'Grew from one person in 2016 into consultants to some of the largest wealth and asset managers in the country.',
      },
      {
        // artificiallawyer.com, 17 February 2026, on its launch. Also opensitysolutions.com/our-company.
        name: 'Opensity',
        site: 'opensitysolutions.com',
        link: 'https://opensitysolutions.com',
        figure: '4,500+',
        unit: 'people',
        about: 'Runs operations for more than 500 clients, leading law firms and financial institutions among them. Over $400 million in annual revenue, with people in four countries.',
      },
    ],
  },

  // HEC Paris's announcements put Renovus first in each edition:
  //   2022  3.16, from 563 firms studied, funds raised 2009-2018   hec.edu/fr/node/8054050
  //   2023  3.89, from 632 firms, funds raised 2010-2019           hec.edu/fr/node/11091330
  //   2024  3.72, from 649 firms, funds raised 2011-2020
  //   2025  3.25, from 695 firms, funds raised 2012-2021           `link`, below; published May 2026
  // The ranking is of small-cap buyout firms. The firms studied are of every size, so don't write
  // "first of 695". Add a year each spring, and change the words in projects.js, if it still holds.
  ranking: {
    width: 420,
    room: 260,
    items: [
      {
        name: 'HEC Paris–Dow Jones ranking',
        site: 'hec.edu',
        link: 'https://www.hec.edu/en/news-room/non-us-firms-dominate-2025-hec-paris-dow-jones-small-cap-buyout-private-equity-ranking-first-time',
        years: [2022, 2023, 2024, 2025],
        about: 'Best-performing small-cap buyout firm in the world, in every edition since 2022. The latest studied 695 private equity firms and the funds they raised between 2012 and 2021.',
      },
    ],
  },

  buyers: {
    width: 540,
    room: 260,
    items: [
      {
        name: 'Thrive Holdings',
        site: 'techcrunch.com',
        link: 'https://techcrunch.com/2026/08/12/openai-backed-thrive-holdings-raises-2b-to-bring-ai-to-the-enterprise/',
        figure: '$2B',
        unit: 'raised',
        about: 'In August 2026, at a $12 billion valuation. It has more than 70 businesses so far, most of them accounting firms and IT companies.',
      },
      {
        // The price and the closing: lw.com, September 2026. The forty acquisitions are from General
        // Catalyst, an investor in Long Lake.
        name: 'Long Lake',
        site: 'generalcatalyst.com',
        link: 'https://www.generalcatalyst.com/stories/manufacturing-outliers-long-lake',
        figure: '$6.3B',
        unit: 'one deal',
        about: 'American Express Global Business Travel, bought in September 2026. Forty acquisitions in two and a half years, all run on an AI platform of its own.',
      },
    ],
  },

  study: {
    width: 420,
    room: 260,
    items: [
      {
        name: 'The lab’s paper in Sensors, 2021',
        site: 'mdpi.com',
        link: 'https://doi.org/10.3390/s21227510',
        figure: '49',
        unit: 'patients',
        about: 'Published after my time there. It takes smartphone and Fitbit data from the sixty days after each patient went home, and uses it to estimate the risk of readmission day by day.',
      },
    ],
  },

  // The term is from Shahidi, Rusak, Manning, Fradkin and Horton, "The Coasean Singularity? Demand,
  // Supply, and Market Design with AI Agents", NBER working paper 34468, November 2025, which is free
  // at nber.org/papers/w34468. The article needs a subscription. The rest is its argument, in brief: in
  // a trial at Anthropic, agents ranked pairs of books as their owners would 61% of the time.
  boundaries: {
    width: 420,
    room: 270,
    items: [
      {
        name: 'AI will redraw the boundaries of companies',
        site: 'economist.com',
        link: 'https://www.economist.com/finance-and-economics/2026/12/17/ai-will-redraw-the-boundaries-of-companies',
        term: 'Coasean singularity',
        about: 'In 1937 Ronald Coase argued that companies exist because using a market is costly. This is what might follow if AI agents made it cheap. The Economist doubts companies will disappear: agents still misread what people want, and some firms may even get bigger.',
      },
    ],
  },

  crosby: {
    width: 400,
    room: 390,
    photo: { src: '/tacit/crosby-office.jpg', width: 960, height: 801, alt: 'Crosby’s office: a lit sign with the firm’s name on a desk, among plants and monitors, and an American flag on the wall.' },
    caption: 'The Crosby office, New York.',
  },

  india: {
    width: 440,
    room: 330,
    photo: { src: '/tacit/inspirit-banner-2019.jpg', width: 960, height: 508, alt: 'An orange and white banner: Inspirit AI, AI Scholars 2019. Welcome to our summer intensive in Artificial Intelligence taught by Stanford Graduate Students and Alumni! New Delhi, June 17th to June 28th.' },
    caption: 'The first of three cities.',
    more: { text: 'Read about that summer', link: '/writing/inspirit-ai-india-2019' },
  },
};

export default comments;
