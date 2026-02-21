import Button from "../components/utils/Button";

const Contact = () => {
    return (
        <div className="_contact">
            <div className="_container">
                <div className="_contact_wrapper">
                    <div className="_contact_left">
                        <div className="_contact_left_top">
                            <h1 className="_h1">Know me better</h1>
                            {/* <div className="_contact_gallery">
                                <img src="/assets/media/pages/contact/contact/image01.png" alt="Gallery 1" />
                                <img src="/assets/media/pages/contact/contact/image02.png" alt="Gallery 2" />
                                <img src="/assets/media/pages/contact/contact/image03.png" alt="Gallery 3" />
                                <img src="/assets/media/pages/contact/contact/image04.png" alt="Gallery 4" />
                                <img src="/assets/media/pages/contact/contact/image05.png" alt="Gallery 5" />
                            </div> */}
                            <div class="gallery">
                                <div class="gallery-wrapper">
                                    <div class="xl-wide">
                                        <img
                                            src="/assets/media/pages/contact/contact/image01.png"
                                        />
                                    </div>
                                    <div class="tall">
                                        <img
                                            src="/assets/media/pages/contact/contact/image02.png"
                                        />
                                    </div>
                                    <div className="tall">
                                        <img
                                            src="/assets/media/pages/contact/contact/image03.png"
                                        />
                                    </div>
                                    <div class="wide">
                                        <img
                                            src="/assets/media/pages/contact/contact/image04.png"
                                        />
                                    </div>
                                    <div className="xl-wide">
                                        <img
                                            src="/assets/media/pages/contact/contact/image05.png"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="_contact_left_bottom">
                            <div className="_contact_card">
                                <div className="_contact_card_header">
                                    <h2>More about me</h2>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48" fill="none">
<g clip-path="url(#clip0_1125_9190)">
<g clip-path="url(#clip1_1125_9190)">
<path d="M23.6084 46.4512C35.7759 46.4512 45.6396 36.5874 45.6396 24.4199C45.6396 12.2524 35.7759 2.38867 23.6084 2.38867C11.4409 2.38867 1.57715 12.2524 1.57715 24.4199C1.57715 36.5874 11.4409 46.4512 23.6084 46.4512Z" stroke="#273860" stroke-width="2.9375"/>
<path d="M11.8584 27.3574C13.0334 32.3512 18.0271 36.1699 23.6084 36.1699C29.1896 36.1699 34.1834 32.3512 35.3584 27.3574" stroke="#273860" stroke-width="2.9375" stroke-linecap="round"/>
<path d="M17.7334 21.4824C19.3557 21.4824 20.6709 20.1673 20.6709 18.5449C20.6709 16.9226 19.3557 15.6074 17.7334 15.6074C16.1111 15.6074 14.7959 16.9226 14.7959 18.5449C14.7959 20.1673 16.1111 21.4824 17.7334 21.4824Z" fill="#273860"/>
<path d="M29.4834 21.4824C31.1057 21.4824 32.4209 20.1673 32.4209 18.5449C32.4209 16.9226 31.1057 15.6074 29.4834 15.6074C27.8611 15.6074 26.5459 16.9226 26.5459 18.5449C26.5459 20.1673 27.8611 21.4824 29.4834 21.4824Z" fill="#273860"/>
</g>
</g>
<defs>
<clipPath id="clip0_1125_9190">
<rect width="47" height="47" fill="white" transform="translate(0.108398 0.919922)"/>
</clipPath>
<clipPath id="clip1_1125_9190">
<rect width="47" height="47" fill="white" transform="translate(0.108398 0.919922)"/>
</clipPath>
</defs>
</svg>
                                </div>
                                <div className="_contact_card_content">
                                    <p>
                                    A creatively curious soul who began in Journalism, wandered through the worlds of Digital Marketing and Customer Communication, and eventually found purpose in Experience Design.
What ties it all together? A deep curiosity about people and how they interact with the world around them. That curiosity fuels my passion for designing intuitive, human-centered experiences — ones that are not just visually appealing but grounded in real user needs and backed by data.
I thrive in collaborative spaces, where ideas are shared, challenged, and refined. Empathy is at the heart of my process — it helps me listen better, think deeper, and design smarter. Whether it’s mapping out user flows or bringing concepts to life, I enjoy the entire journey from ideation to execution.
For me, design isn’t just about aesthetics — it’s about impact, clarity, and making everyday interactions a little more delightful.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="_contact_right">
                        <div className="_contact_right_content">
                            <h2>Let's connect</h2>
                            <form className="_contact_form">
                                <div className="_form_row">
                                    <div className="_form_group">
                                        <label>First Name</label>
                                        <input type="text" />
                                    </div>
                                    <div className="_form_group">
                                        <label>Last Name</label>
                                        <input type="text" />
                                    </div>
                                </div>
                                <div className="_form_row">
                                    <div className="_form_group">
                                        <label>Email</label>
                                        <input type="email" />
                                    </div>
                                    <div className="_form_group">
                                        <label>Phone</label>
                                        <input type="tel" />
                                    </div>
                                </div>
                                <div className="_form_group">
                                    <label>Subject</label>
                                    <input type="text" />
                                </div>
                                <div className="_form_group">
                                    <label>Your Message</label>
                                    <textarea></textarea>
                                </div>
                                <Button className="_primary_regular_button _regular_btn">
                                    <span>Send Message</span>
                                </Button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;