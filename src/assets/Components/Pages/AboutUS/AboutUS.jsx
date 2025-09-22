    import React from 'react';
    import styles from './AboutUS.module.css';
    import { FaTwitter, FaFacebookF, FaGooglePlusG, FaLinkedinIn } from 'react-icons/fa';


    const teamMembers = [
    { name: 'Jessica Lee',  titleteam: 'CEO',                image: '/img2.jpg' },
    { name: 'John Bennett', titleteam: 'Asia Tour Expert',   image: '/img3.jpg' },
    { name: 'Christina Hardy', titleteam: 'Marketing Manager', image: '/img4.jpg' },
    { name: 'Oliver Doe',   titleteam: 'Europe Tour Expert', image: '/img5.jpg' },
    { name: 'Jane Bennett', titleteam: 'Customer Support',   image: '/img6.jpg' },
    ];
    const AboutUS = () => {
        return (
            <>
                {/* 1st part */}
                <div
                    className={styles.hero}
                    style={{ backgroundImage: `url("/public/aboutpic.jpg")` }}
                >
                    <div className={styles.overlay}>
                        <h1 className={styles.title}>
                            We are Grand Car Rental <br />
                            Best Car Rental WordPress Theme
                        </h1>
                        <p className={styles.subtitle}>
                            Car rental, limousine, and car hire. All in one service.
                        </p>
                    </div>
                </div>

                {/* 2nd Part */}
                <div className={styles.wrapper}>
                    <div className={styles.content}>
                        <h1 className={styles.heading}>
                            This adventure isn’t about change but it seems to be an inevitability.
                        </h1>
                        <p className={styles.description}>
                            Meh synth Schlitz, tempor duis single-origin coffee ea next level ethnic fingerstache fanny pack nostrud.
                            Photo booth anim 8-bit hella, PBR 3 wolf moon beard Helvetica. Salvia esse nihil, flexitarian Truffaut
                            synth art party deep v chillwave. Seitan High Life reprehenderit consectetur cupidatat kogi. Et leggings
                            fanny pack, elit bespoke vinyl art party Pitchfork selfies master cleanse.
                        </p>

                        <div className={styles.stats}>
                            <div className={styles.stat}>
                                <div className={styles.number}>1,109</div>
                                <div className={styles.label}>Trips</div>
                            </div>
                            <div className={styles.stat}>
                                <div className={styles.number}>7,010</div>
                                <div className={styles.label}>Happy Customers</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 3rd Part */}
                <div className={styles.container}>
                    <div className={styles.formSection}>
                        <h2 className={styles.titlesec}>Get In Touch With Us</h2>
                        <p className={styles.subtitlesec}>This is sample of sub title.</p>
                        <form className={styles.form}>
                            <label>Your Name*</label>
                            <input type="text" placeholder="Enter your name" required />

                            <label>Your Email*</label>
                            <input type="email" placeholder="Enter your email" required />

                            <label>Subject</label>
                            <input type="text" placeholder="Subject" />

                            <label>Your Message</label>
                            <textarea rows="5" placeholder="Write your message..." />

                            <button type="submit" className={styles.button}>Send</button>
                        </form>
                    </div>
                    <div
                        className={styles.imageSection}
                        style={{ backgroundImage: "url('/public/aboutpic.jpg')" }}
                    ></div>
                </div>

                {/* Our Team */}

                <div className={styles.wrapperteam}>
                    <h2 className={styles.titleteam}>Meet Our Team</h2>
                    <p className={styles.subtitleteam}>Car rental, limousine, and car hire. All in one service.</p>
                    <div className={styles.teamGrid}>
                        {teamMembers.map((member, index) => (
                            <div key={index} className={styles.member}>
                                <div
                                    className={styles.imageWrapper}
                                    style={{ backgroundImage: `url(${member.image})` }}
                                >
                                    <div className={styles.overlayteam}>
                                        <FaTwitter className={styles.icon} />
                                        <FaFacebookF className={styles.icon} />
                                        <FaGooglePlusG className={styles.icon} />
                                        <FaLinkedinIn className={styles.icon} />
                                    </div>
                                </div>
                                <h3 className={styles.name}>{member.name}</h3>
                                <p className={styles.role}>{member.titleteam}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </>
        );
    };

    export default AboutUS;