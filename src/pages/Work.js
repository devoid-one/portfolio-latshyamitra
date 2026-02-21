import { Link } from "react-router-dom";

const projects = [
    {
        title: "FinIndia",
        description: "A platform that connects users with Chartered Accountants to securely obtain verified financial certificates online.",
        role: "User Experience Designer",
        image: "finIndia"
    },
    {
        title: "Rumailah Farms",
        description: "A platform that allows users to seamlessly order coffee and food from Rumailah Farms stores, enhancing convenience through a smooth digital experience.",
        role: "User Experience Designer",
        image: "rumailahFarms"
    },
    {
        title: "Homekeyy - Admin Panel",
        description: "An admin panel for managing properties, users, and service workflows in a comprehensive property management ecosystem.",
        role: "Product Designer",
        image: "homekeyy"
    },
    {
        title: "StockIt",
        description: "A platform that enables users to track, trade, and manage stocks in real time with a user-friendly, data-driven interface.",
        role: "User Experience Designer",
        image: "stockit"
    }
];

const Work = () => {
    return ( 
        <section className="_work">
            <div className="_container">
                <div className="_work_wrapper">
                    <h2 className="_work_title _h1">Selected projects</h2>
                    <div className="_work_content">
                        <div className="_work_content_cards">
                            {projects.map((project, index) => (
                                <div key={index} className="_work_content_card">
                                    <div className="_work_content_card_info">
                                        <div className="_work_content_card_detail">
                                            <h3 className="_work_content_card_detail_title">{project.title}</h3>
                                            <p className="_work_content_card_detail_text">
                                                {project.description}
                                            </p>
                                            <div className="_work_content_card_detail_role">
                                                <p>
                                                    <span>My role:</span>
                                                    <span>{project.role}</span>
                                                </p>
                                            </div>
                                        </div>
                                        <div className="_work_content_card_button">
                                            <Link className="_hero_left_about-me_button _primary_rounded_button">
                                                <svg className="path-to-animate" xmlns="http://www.w3.org/2000/svg" width="56" height="57" viewBox="0 0 56 57" fill="none">
                                                    <path d="M5.16135 28.3082C5.16135 41.0707 15.5074 51.4167 28.2698 51.4167C41.0323 51.4167 51.3783 41.0707 51.3783 28.3082C51.3783 15.5458 41.0323 5.19977 28.2698 5.19977C15.5074 5.19977 5.16135 15.5458 5.16135 28.3082Z" stroke="#F4D255" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                                    <path d="M28.2698 37.5516L37.5132 28.3082L28.2698 19.0648" stroke="#F4D255" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                                    <path d="M19.0264 28.3082H37.5132" stroke="#F4D255" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                                </svg>
                                            </Link>
                                        </div>
                                    </div>
                                    <div className="_work_content_card_media">
                                        <img 
                                            className="_work_content_card_media_image" 
                                            src={`/assets/media/pages/work/work/${project.image}.png`} 
                                            alt={project.title} 
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
     );
}
 
export default Work;