import { Link } from "react-router-dom";

const Header = () => {
    return (
        <>
            <header className="_header">
                <div className="_container_more">
                    <div className="_header_wrapper _container">
                        <div className="_header_left">
                            <span className="_header_left_item _header_logo_wrapper">
                                <img className="_header_logo" src="/assets/logo.png"/>
                            </span>
                        </div>
                        <nav className="_header_right">
                            <div className="_header_right_item">
                                <Link className="_header_nav_link">Work</Link>
                            </div>
                            <div>
                                <Link className="_header_nav_link">Know me</Link>
                            </div>
                        </nav>
                    </div>
                </div>
            </header>
        </>
    );
}
 
export default Header;