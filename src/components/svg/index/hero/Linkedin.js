import { Link } from "react-router-dom";

const Linkedin = () => {
    return (
        <>
            <Link to="https://linkedin.com" target="_blank" className="_hero_left_social_wrapper_item_link _hero_left_social_wrapper_item_link_linkedin">
                <svg width={94} height={208} viewBox="0 0 94 208" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="0.575073" width="93.2465" height="207.584" rx="46.6232" fill="#DDD7FB" />
                    <rect x="88.8625" y="58.6442" width={61} height={61} rx="30.5" transform="rotate(150 88.8625 58.6442)" fill="white" />
                    <path d="M57.9239 47.969L49.7812 33.8655M32.857 43.6367L36.9284 50.6884C37.7922 52.1846 39.215 53.2763 40.8838 53.7235C42.5526 54.1706 44.3306 53.9366 45.8268 53.0727C47.323 52.2089 48.4148 50.7861 48.8619 49.1173C49.3091 47.4485 49.075 45.6705 48.2112 44.1743L44.1398 37.1225L52.2825 51.226M61.777 51.3857L58.9563 53.0143" stroke="#2A1C21" strokeWidth="2.11709" />
                </svg>
            </Link>
        </>
    );
}
 
export default Linkedin;