import { Link, useLocation } from 'react-router-dom';
import Button from '../utils/Button';

const Footer = () => {
    const location = useLocation();
    
    if (location.pathname === '/') {
        return null;
    }

    return (
        <footer className="_footer">
            <div className="_container">
                <div className="_footer_wrapper">
                    <div className="_footer_content">
                        <div className="_footer_left">
                            <h2 className="_footer_left_title">
                            LET'S WORK TOGETHER
                            </h2>
                        </div>
                        <div className="_footer_right">
                            <Button className="_primary_regular_button _regular_btn">
                                <span>Contact me</span>
                                <Link class=" _hero_left_about-me_button _primary_rounded_button">
                                    <svg class="path-to-animate" xmlns="http://www.w3.org/2000/svg" width="29" height="29" viewBox="0 0 56 57" fill="none">
                                        <path d="M5.16135 28.3082C5.16135 41.0707 15.5074 51.4167 28.2698 51.4167C41.0323 51.4167 51.3783 41.0707 51.3783 28.3082C51.3783 15.5458 41.0323 5.19977 28.2698 5.19977C15.5074 5.19977 5.16135 15.5458 5.16135 28.3082Z" stroke="#F4D255" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                        <path d="M28.2698 37.5516L37.5132 28.3082L28.2698 19.0648" stroke="#F4D255" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                        <path d="M19.0264 28.3082H37.5132" stroke="#F4D255" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                    </svg>
                                </Link>
                            </Button>
                        </div>
                    </div>
                    <div className="_footer_bottom">
                        <div className="_footer_social">
                            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                                <svg xmlns="http://www.w3.org/2000/svg" width="41" height="40" viewBox="0 0 41 40" fill="none">
                                <rect x="0.982154" y="0.655738" width="38.6885" height="38.6885" rx="19.3443" fill="white"/>
                                <rect x="0.982154" y="0.655738" width="38.6885" height="38.6885" rx="19.3443" stroke="#2A1C21" stroke-width="1.31148"/>
                                <path d="M14.396 16.2057V26.8846M27.2107 26.8846V21.5452C27.2107 20.4123 26.7606 19.3258 25.9596 18.5247C25.1585 17.7237 24.072 17.2736 22.9391 17.2736C21.8062 17.2736 20.7198 17.7237 19.9187 18.5247C19.1176 19.3258 18.6676 20.4123 18.6676 21.5452V26.8846V16.2057M13.3281 13.0021H15.4639" stroke="#2A1C21" stroke-width="1.38826"/>
                                </svg>
                                LinkedIn
                            </a>
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                                <svg xmlns="http://www.w3.org/2000/svg" width="41" height="40" viewBox="0 0 41 40" fill="none">
                                <rect x="0.982154" y="0.655738" width="38.6885" height="38.6885" rx="19.3443" fill="white"/>
                                <rect x="0.982154" y="0.655738" width="38.6885" height="38.6885" rx="19.3443" stroke="#2A1C21" stroke-width="1.31148"/>
                                <path d="M10.3267 20C10.3267 15.2863 10.3267 12.9284 11.7909 11.4642C13.2551 10 15.6119 10 20.3267 10C25.0403 10 27.3982 10 28.8624 11.4642C30.3267 12.9284 30.3267 15.2853 30.3267 20C30.3267 24.7137 30.3267 27.0716 28.8624 28.5358C27.3982 30 25.0414 30 20.3267 30C15.613 30 13.2551 30 11.7909 28.5358C10.3267 27.0716 10.3267 24.7147 10.3267 20Z" stroke="#2A1C21" stroke-width="1.57895" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M26.1248 14.209H26.1143M25.0638 19.9985C25.0638 21.2547 24.5647 22.4596 23.6764 23.3479C22.7881 24.2362 21.5832 24.7353 20.3269 24.7353C19.0706 24.7353 17.8658 24.2362 16.9775 23.3479C16.0891 22.4596 15.5901 21.2547 15.5901 19.9985C15.5901 18.7422 16.0891 17.5373 16.9775 16.649C17.8658 15.7607 19.0706 15.2616 20.3269 15.2616C21.5832 15.2616 22.7881 15.7607 23.6764 16.649C24.5647 17.5373 25.0638 18.7422 25.0638 19.9985Z" stroke="#2A1C21" stroke-width="1.57895" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>
                                Instagram
                            </a>
                            <a href="https://dribbble.com" target="_blank" rel="noopener noreferrer">
                                <svg xmlns="http://www.w3.org/2000/svg" width="41" height="40" viewBox="0 0 41 40" fill="none">
                                <rect x="0.982154" y="0.655738" width="38.6885" height="38.6885" rx="19.3443" fill="white"/>
                                <rect x="0.982154" y="0.655738" width="38.6885" height="38.6885" rx="19.3443" stroke="#2A1C21" stroke-width="1.31148"/>
                                <path d="M28.9863 24.9997C31.7477 20.2167 30.109 14.1008 25.326 11.3394C20.5431 8.57798 14.4272 10.2167 11.6658 14.9997C8.90435 19.7826 10.5431 25.8985 15.326 28.6599C20.109 31.4213 26.2249 29.7826 28.9863 24.9997Z" stroke="#2A1C21" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M26.421 11.9712C25.7983 12.698 25.2442 13.4809 24.7659 14.3099C22.0899 18.9449 22.084 24.439 24.2545 29.1956M17.7642 10.4372C19.3749 14.9814 19.0443 20.2199 16.4153 24.7735C15.7423 25.9392 14.9553 26.9963 14.0784 27.9392" stroke="#2A1C21" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M30.2952 22.7325C29.3512 21.8933 28.3241 21.1526 27.23 20.5216C21.7619 17.3646 15.3473 17.317 10.0317 19.8298" stroke="#2A1C21" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>
                                Dribbble
                            </a>
                        </div>
                        <div className="_footer_nav">
                            <Link to="/work">Work</Link>
                            <Link to="/about">Know me</Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;