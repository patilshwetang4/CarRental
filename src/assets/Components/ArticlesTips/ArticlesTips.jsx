import React from 'react';
import styles from '../ArticlesTips/articlesTips.module.css';

const articles = [
  {
    date: 'January 12, 2017',
    title: 'What To Do if Your Rental Car Has Met With An Accident',
    excerpt: 'Meh synth Schlitz, tempor duis single-origin coffee ea next level ethnic fingerstache...',
    image: '/article1.jpg',
  },
  {
    date: 'January 10, 2017',
    title: 'On The Trail of 6 Best Foods in North America',
    excerpt: 'Meh synth Schlitz, tempor duis single-origin coffee ea next level ethnic fingerstache...',
    image: '/article2.jpg',
  },
  {
    date: 'January 9, 2017',
    title: 'Car Rental Mistakes That Can Cost You Big',
    excerpt: 'Meh synth Schlitz, tempor duis single-origin coffee ea next level ethnic fingerstache...',
    image: '/article3.jpg',
  },
];

const ArticlesTips = () => {
  return (
    <section className={styles.wrapper}>
      <h2 className={styles.title} >Articles & Tips</h2>
      <p className={styles.subtitle}>Explore some of the best tips from around the world</p>

      <div className={styles.grid}>
        {articles.map((article, index) => (
          <div className={styles.card} key={index}>
            <img src={article.image} alt={article.title} className={styles.image} />
            <div className={styles.content}>
              <span className={styles.date}>{article.date.toUpperCase()}</span>
              <h3 className={styles.heading}>{article.title}</h3>
              <p className={styles.excerpt}>{article.excerpt}</p>
              <a href="#" className={styles.readMore}>Read More</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ArticlesTips;