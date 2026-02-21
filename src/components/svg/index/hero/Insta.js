import { Link } from "react-router-dom";

const Insta = () => {
    return (
        <>
            <Link to="https://instagram.com" target="_blank" className="_hero_left_social_wrapper_item_link _hero_left_social_wrapper_item_link_insta">
                <svg width={94} height={208} viewBox="0 0 94 208" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="0.643066" width="93.2465" height="207.584" rx="46.6232" fill="#2A1C21" />
                    <rect x="75.8145" y="15.6733" width={61} height={61} rx="30.5" transform="rotate(90 75.8145 15.6733)" fill="white" />
                    <path d="M32.1074 38.5487C35.7016 32.3234 37.4995 29.2093 40.5497 28.392C43.6 27.5747 46.7126 29.3718 52.9393 32.9668C59.1646 36.561 62.2787 38.3589 63.096 41.4091C63.9133 44.4593 62.1162 47.572 58.5212 53.7987C54.927 60.024 53.1291 63.138 50.0789 63.9553C47.0287 64.7726 43.916 62.9756 37.6893 59.3806C31.464 55.7864 28.35 53.9885 27.5326 50.9383C26.7153 47.888 28.5124 44.7754 32.1074 38.5487Z" stroke="#2A1C21" strokeWidth="2.40789" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M57.3866 42.9481L57.3727 42.9401M51.5708 49.7852C50.6129 51.4443 49.0351 52.655 47.1846 53.1509C45.334 53.6467 43.3623 53.3872 41.7031 52.4292C40.0439 51.4713 38.8332 49.8935 38.3374 48.043C37.8415 46.1924 38.1011 44.2207 39.059 42.5615C40.017 40.9023 41.5947 39.6917 43.4453 39.1958C45.2959 38.6999 47.2676 38.9595 48.9268 39.9174C50.5859 40.8754 51.7966 42.4532 52.2925 44.3037C52.7883 46.1543 52.5287 48.126 51.5708 49.7852Z" stroke="#2A1C21" strokeWidth="2.40789" strokeLinecap="round" strokeLinejoin="round" />
                </svg>

            </Link>
        </>
    );
}

export default Insta;