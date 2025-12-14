
import "./Footer.css";
export default function Footer() {
    return (
        <>
            <footer className="footer">
                <div className="container text-center">
                    <div className="row">
                        <div className="col-md-4">
                            <h2>Location</h2>
                            <p>2215 John Daniel Drive</p>
                            <p>Clark, New Orleans</p>
                        </div>
                        <div className="col-md-4">
                            <h2>AROUND THE WEB</h2>
                            <ul className="social d-flex justify-content-center pt-2">
                                <li><i className="fa-brands fa-facebook"></i></li>
                                <li><i className="fa-brands fa-twitter"></i></li>
                                <li><i className="fa-brands fa-linkedin"></i></li>
                                <li><i className="fa-brands fa-youtube"></i></li>
                            </ul>
                        </div>
                        <div className="col-md-4">
                            <h2>ABOUT FREELANCER</h2>
                            <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
                        </div>
                    </div>
                </div>
            </footer>
                <div className="inform text-white">
                    <p>Copyright © Your Website 2023</p>
                </div>
        </>
    );
}