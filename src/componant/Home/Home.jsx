
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import "./Home.css";
export default function Home() {
    return (
        <>
            <Navbar />
            <div className="home">
                <div className="container">
                    <div className="col-12 text-center py-5" >
                        <img src="https://routeegy.github.io/startFramework/assets/images/avataaars.svg" className="w-25 m-auto d-block home-img" alt="" />
                        <h1 className="text-white py-4 title position-relative w-fit m-auto display-4">Start Framework</h1>
                        <i className="fa-solid fa-star text-white"></i>
                        <p className="text-white pt-4">Graphic Artist - Web Designer - Illustrator</p>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}