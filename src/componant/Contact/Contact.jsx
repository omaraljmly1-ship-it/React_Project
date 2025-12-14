import Navbar from "../Navbar/Navbar.jsx"
import Footer from "../Footer/Footer.jsx"
import "./Contact.css"
import { useState } from "react";

export default function Contact() {
    const [values, setValues] = useState({
        name: "",
        age: "",
        email: "",
        password: ""
    });

    function handleChange(e) {
        const { id, value } = e.target;
        setValues(prev => ({
            ...prev,
            [id]: value
        }));
    }

    function labelClass(value) {
        return `
      ${value ? "opacity-100 animate__animated animate__fadeInUp" : "opacity-0"}
    `;
    }

    return <>
        <Navbar />
        <div className="contact">
            <h1 className="display-6 text-center py-3 fw-bold ocn-title position-relative w-fit m-auto">CONTACT SECTION</h1>
            <i className="fa-solid fa-star m-auto"></i>
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <form className="d-flex flex-column w-50 m-auto">
                            <label htmlFor="name" className={labelClass(values.name)}>Name</label>
                            <input id="name" type="text" onInput={handleChange} />

                            <label htmlFor="age" className={labelClass(values.age)}>Age</label>
                            <input id="age" type="number" onInput={handleChange} />

                            <label htmlFor="email" className={labelClass(values.email)}>Email</label>
                            <input id="email" type="email" onInput={handleChange} />

                            <label htmlFor="password" className={labelClass(values.password)}>Password</label>
                            <input id="password" type="password" onInput={handleChange} />
                            <button type="button" className="btn w-fit text-white mb-5">Send Message</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
        <Footer />
    </>
}
