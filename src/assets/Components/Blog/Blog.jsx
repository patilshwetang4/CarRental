import React from 'react'
import styles from './Blog.module.css'

const blogPosts = [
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
    image: '/article3.jpg',
  },
  {
    date: 'January 9, 2017',
    title: 'Car Rental Mistakes That Can Cost You Big',
    excerpt: 'Meh synth Schlitz, tempor duis single-origin coffee ea next level ethnic fingerstache...',
    image: '/article2.jpg',
  },
  {
    date: 'January 9, 2017',
    title: 'Car Rental Mistakes That Can Cost You Big',
    excerpt: 'Meh synth Schlitz, tempor duis single-origin coffee ea next level ethnic fingerstache...',
    image: '/BlueCar.jpg',
  },
  {
    date: 'January 9, 2017',
    title: 'Car Rental Mistakes That Can Cost You Big',
    excerpt: 'Meh synth Schlitz, tempor duis single-origin coffee ea next level ethnic fingerstache...',
    image: '/Audi.jpg',
  },
  {
    date: 'January 9, 2017',
    title: 'Car Rental Mistakes That Can Cost You Big',
    excerpt: 'Meh synth Schlitz, tempor duis single-origin coffee ea next level ethnic fingerstache...',
    image: '/SpeedMeter.jpg',
  },
  {
    date: 'January 9, 2017',
    title: 'Car Rental Mistakes That Can Cost You Big',
    excerpt: 'Meh synth Schlitz, tempor duis single-origin coffee ea next level ethnic fingerstache...',
    image: '/imgi_8.jpg',
  },
  {
    date: 'January 9, 2017',
    title: 'Car Rental Mistakes That Can Cost You Big',
    excerpt: 'Meh synth Schlitz, tempor duis single-origin coffee ea next level ethnic fingerstache...',
    image: '/imgi_9.jpg',
  },
  {
    date: 'January 9, 2017',
    title: 'Car Rental Mistakes That Can Cost You Big',
    excerpt: 'Meh synth Schlitz, tempor duis single-origin coffee ea next level ethnic fingerstache...',
    image: '/imgi_10.jpg',
  },

];
const Blog = () => {
  return (
    <div>
      <div
        className={styles.heroSection}
        style={{ backgroundImage: "url('/article3.jpg')" }}
      >
        <div className={styles.overlay}>
          <h1 className={styles.title1}>Blog Grid Fullwidth</h1>
          <p className={styles.tagline}>
            This is sample of page tagline and you can set it up using page option
          </p>
        </div>
      </div>

      <div className={styles.container}>
        {blogPosts.map((post, index) => (
          <div className={styles.card} key={index}>
            <div className={styles.imagediv}> <img src={post.image} alt={post.title} className={styles.image} /> </div>
            <div className={styles.content}>
              <p className={styles.date}>{post.date}</p>
              <h3 className={styles.title}>{post.title}</h3>
              <p className={styles.excerpt}>{post.excerpt}</p>
              <p className={styles.readMore}>
                Read More <span>&#8250;</span>
              </p>
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}

export default Blog;