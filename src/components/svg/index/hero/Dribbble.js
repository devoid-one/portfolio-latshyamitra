import { Link } from "react-router-dom";

const Dribbble = () => {
    return (
        <>
            <Link to="https://dribbble.com" target="_blank" className="_hero_left_social_wrapper_item_link _hero_left_social_wrapper_item_link_dribbble">
                <svg width={94} height={209} viewBox="0 0 94 209" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x={1} y="1.52905" width="91.2465" height="205.584" rx="45.6232" fill="white" />
                    <rect x={1} y="1.52905" width="91.2465" height="205.584" rx="45.6232" stroke="#2A1C21" strokeWidth={2} />
                    <rect x="36.4422" y="4.09039" width={59} height={59} rx="29.5" transform="rotate(30 36.4422 4.09039)" fill="white" />
                    <rect x="36.4422" y="4.09039" width={59} height={59} rx="29.5" transform="rotate(30 36.4422 4.09039)" stroke="#2A1C21" strokeWidth={2} />
                    <path d="M54.8652 57.5932C62.1592 53.382 64.6583 44.0553 60.4471 36.7613C56.2359 29.4674 46.9092 26.9683 39.6152 31.1794C32.3212 35.3906 29.8222 44.7174 34.0333 52.0113C38.2445 59.3053 47.5712 61.8044 54.8652 57.5932Z" stroke="#2A1C21" strokeWidth="2.2875" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M61.4109 38.4315C60.0342 38.9166 58.7055 39.5281 57.4416 40.2583C50.3733 44.3392 46.1763 51.5907 45.4161 59.5277M51.1475 29.8048C49.8098 37.0344 45.3789 43.7009 38.4347 47.7101C36.657 48.7364 34.8116 49.5325 32.9345 50.109" stroke="#2A1C21" strokeWidth="2.2875" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M58.3228 55.5966C57.7158 53.7686 56.9243 52.0071 55.9603 50.3396C51.1459 42.0007 42.7106 37.0467 33.7743 36.3123" stroke="#2A1C21" strokeWidth="2.2875" strokeLinecap="round" strokeLinejoin="round" />
                </svg>

            </Link>
        </>
    );
}

export default Dribbble;