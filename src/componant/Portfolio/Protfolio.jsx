import Navbar from "../Navbar/Navbar.jsx"
import Footer from "../Footer/Footer.jsx"
import "./protfolio.css"
export default function Portfolio() {
    function clickedImage(e) {
        const layer = document.querySelector(".layer");
        const img =
            e.currentTarget.nextElementSibling;

        layer.classList.replace("d-none", "d-flex");
        layer.querySelector("img").src = img.src;
    }
    return <>
        <Navbar />
        <div className="portfolio ">
            <div className="layer w-100 h-100  d-none justify-content-center align-items-center position-fixed" onClick={(e) => {e.target.classList.add("d-none")}}>
                <img src="https://routeegy.github.io/startFramework/assets/images/poert1.png" alt="" className="  " />
            </div>
            <div className="container">
                <div className="prot-dsi">
                    <h1 className="pro-title position-relative w-fit m-auto pb-3 fw-bold">PORTFOLIO COMPNANT</h1>
                    <i className="fa-solid fa-star text-center w-100"></i>
                </div>
                <div className="row g-4 mt-3">
                    <div className="image col-md-4 ">
                        <div className="inner position-relative">
                            <div className="hover-layer rounded-3 d-flex align-items-center justify-content-center display-1 text-white" onClick={clickedImage}><i class="fa-solid fa-plus"></i></div>
                            <img src="https://routeegy.github.io/startFramework/assets/images/poert1.png" alt="" className="w-100 rounded-3" />
                        </div>
                    </div>
                    <div className="image col-md-4">
                        <div className="inner position-relative">
                            <div className="hover-layer rounded-3 d-flex align-items-center justify-content-center display-1 text-white" onClick={clickedImage}><i class="fa-solid fa-plus"></i></div>
                            <img src="https://routeegy.github.io/startFramework/assets/images/port2.png" alt="" className="w-100 rounded-3" />
                        </div>
                    </div>
                    <div className="image col-md-4">
                        <div className="inner position-relative">
                            <div className="hover-layer rounded-3 d-flex align-items-center justify-content-center display-1 text-white" onClick={clickedImage}><i class="fa-solid fa-plus"></i></div>
                            <img src="https://routeegy.github.io/startFramework/assets/images/port3.png" alt="" className="w-100     rounded-3" />
                        </div>
                    </div>
                    <div className="image col-md-4">
                        <div className="inner position-relative">
                            <div className="hover-layer rounded-3 d-flex align-items-center justify-content-center display-1 text-white" onClick={clickedImage}><i class="fa-solid fa-plus"></i></div>
                            <img src="https://routeegy.github.io/startFramework/assets/images/poert1.png" alt="" className="w-100 rounded-3" />
                        </div>
                    </div>
                    <div className="image col-md-4">
                        <div className="inner position-relative">
                            <div className="hover-layer rounded-3 d-flex align-items-center justify-content-center display-1 text-white" onClick={clickedImage}><i class="fa-solid fa-plus"></i></div>
                            <img src="https://routeegy.github.io/startFramework/assets/images/port2.png" alt="" className="w-100 rounded-3" /></div>
                    </div>
                    <div className="image col-md-4">
                        <div className="inner position-relative">
                            <div className="hover-layer rounded-3 d-flex align-items-center justify-content-center display-1 text-white" onClick={clickedImage}><i class="fa-solid fa-plus"></i></div>
                            <img src="https://routeegy.github.io/startFramework/assets/images/port3.png" alt="" className="w-100 rounded-3" /></div>
                    </div>
                </div>
            </div>
        </div>
        <Footer />
    </>

}
