import Navbar from "../Navbar/Navbar"
import Footer from "../Footer/Footer"
import "./About.css"
export default function Home() {
    return <>
        <Navbar />
        <div className="about text-white">
            <div className="container ">
                <div className="about-dis text-center mb-5">
                    <h1 className="m-auto w-fit position-relative pt-5 pb-2">ABOUT COMPONENT</h1>
                    <i className="fa-solid fa-star text-white"></i>
                </div>
                <div className="row pb-5">
                    <div className="col-md-6">
                       <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
                    </div>
                    <div className="col-md-6">
                       <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
                    </div>
                </div>
            </div>
        </div>
        <Footer />
    </>
}
