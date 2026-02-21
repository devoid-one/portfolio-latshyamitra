import { Link } from "react-router-dom";
import Semail from "../svg/Semail";
import Sfile from "../svg/Sfile";
import Dribbble from "../svg/index/hero/Dribbble";
import Linkedin from "../svg/index/hero/Linkedin";
import Insta from "../svg/index/hero/Insta";

const Hero = () => {
    return (
        <>
            <section className="_hero">
                <div className="_container">
                    <div className=" _hero_wrapper">
                        <div className="_hero_left">
                            <h1 className="_hero_left_title _h1">Hi! it's great to see you here. <span>I'm Latshyamitra</span></h1>
                            <div className="_hero_left_info">
                                <div className="_hero_left_about-me">
                                    <div className="_hero_left_about-me_title_wrapper">
                                        <h2 className="_hero_left_about-me_title _h2">Abount me</h2>
                                        <Link class=" _hero_left_about-me_button _primary_rounded_button">
                                            <svg class="path-to-animate" xmlns="http://www.w3.org/2000/svg" width="56" height="57" viewBox="0 0 56 57" fill="none">
                                                <path d="M5.16135 28.3082C5.16135 41.0707 15.5074 51.4167 28.2698 51.4167C41.0323 51.4167 51.3783 41.0707 51.3783 28.3082C51.3783 15.5458 41.0323 5.19977 28.2698 5.19977C15.5074 5.19977 5.16135 15.5458 5.16135 28.3082Z" stroke="#F4D255" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M28.2698 37.5516L37.5132 28.3082L28.2698 19.0648" stroke="#F4D255" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M19.0264 28.3082H37.5132" stroke="#F4D255" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                            </svg>
                                        </Link>
                                    </div>
                                    <div className="_hero_left_about-me_typo_wrapper">
                                        <p className="_hero_left_about-me_typo">
                                            As a UX designer, I obsess over clean flows, user smiles, and pixel-perfect rebellion. With a journalistic eye and a design mind, I’ve got the full-stack UX toolkit—and a love for clarity over clutter. 
                                        </p>
                                        <p className="_hero_left_about-me_typo">
                                            I will redesign bad interfaces in my dreams.
                                        </p>
                                    </div>
                                </div>
                                <div className="_hero_left_social_wrapper">
                                    <div className="_hero_left_social_wrapper_item">
                                        <Dribbble/>
                                        <Insta/>
                                        <Linkedin/>
                                    </div>
                                </div>
                                <div className="_hero_left_tagline_wrapper">
                                    <img className="_hero_left_tagline" src="/assets/media/pages/index/hero/tagline.png"/>
                                </div>
                                <figure className="_hero_left_profile-pic_wrapper">
                                    <img className="_hero_left_profile-pic" src="/assets/media/pages/index/hero/profile_pic.png"/>
                                </figure>
                            </div>
                        </div>
                        <div className="_hero_right">
                            <div className="_hero_right_top">
                                
                                <div className="_hero_right_title_wrapper">
                                    <h2 className="_hero_right_title _h2">Projects</h2>
                                    
                                    <Link class=" _hero_left_about-me_button _primary_rounded_button">
                                        <svg class="path-to-animate" xmlns="http://www.w3.org/2000/svg" width="56" height="57" viewBox="0 0 56 57" fill="none">
                                            <path d="M5.16135 28.3082C5.16135 41.0707 15.5074 51.4167 28.2698 51.4167C41.0323 51.4167 51.3783 41.0707 51.3783 28.3082C51.3783 15.5458 41.0323 5.19977 28.2698 5.19977C15.5074 5.19977 5.16135 15.5458 5.16135 28.3082Z" stroke="#F4D255" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                            <path d="M28.2698 37.5516L37.5132 28.3082L28.2698 19.0648" stroke="#F4D255" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                            <path d="M19.0264 28.3082H37.5132" stroke="#F4D255" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                        </svg>
                                    </Link>
                                </div>
                                <figure className="_hero_right_media_wrapper">
                                    <img className="_hero_right_media" src="/assets/media/pages/index/hero/project_rumailah.png"/>
                                </figure>
                                <div className="_hero_right_bottom_typo_wrapper">
                                    <p className="_hero_right_bottom_typo">
                                    Sed ut perspiciatis unde omnis ignite the passion
                                    </p>
                                </div>
                            </div>
                            <div className="_hero_right_bottom">
                                <div className="_hero_right_bottom_title_wrapper">
                                    <h2 className="_hero_right_bottom_title _h2">Contact me</h2>
                                    <Link class=" _hero_left_about-me_button _primary_rounded_button">
                                            <svg class="path-to-animate" xmlns="http://www.w3.org/2000/svg" width="56" height="57" viewBox="0 0 56 57" fill="none">
                                                <path d="M5.16135 28.3082C5.16135 41.0707 15.5074 51.4167 28.2698 51.4167C41.0323 51.4167 51.3783 41.0707 51.3783 28.3082C51.3783 15.5458 41.0323 5.19977 28.2698 5.19977C15.5074 5.19977 5.16135 15.5458 5.16135 28.3082Z" stroke="#F4D255" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M28.2698 37.5516L37.5132 28.3082L28.2698 19.0648" stroke="#F4D255" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M19.0264 28.3082H37.5132" stroke="#F4D255" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                            </svg>
                                        </Link>
                                </div>
                                <div className="_hero_right_bottom_links">
                                    <Link className="_hero_right_bottom_link_left _hero_right_bottom_link">
                                        <Semail/>
                                        Mail me
                                    </Link>
                                    <Link className="_hero_right_bottom_link_right _hero_right_bottom_link">
                                        <Sfile/>
                                        Résumé
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
 
export default Hero;