import { NavLink } from 'react-router-dom'
const Navbar = () => {
    return (
        <>

            <nav className="navbar navbar-expand-lg bg-dark">
                <div className="container-fluid">
                    <NavLink className="navbar-brand" to="/"><h2 className='text-primary fw-bold h3'>React Hook</h2></NavLink>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <NavLink className="nav-link text-light" aria-current="page" to="/">Home</NavLink>
                            </li>

                            <li className="nav-item">
                                <NavLink className="nav-link text-light" aria-current="page" to="/about/12345/Pratik">About</NavLink>
                            </li>


                            <li className="nav-item">
                                <NavLink className="nav-link text-light" aria-current="page" to="/contact">Contact</NavLink>
                            </li>

                            <li className="nav-item">
                                <NavLink className="nav-link text-light" aria-current="page" to="/service">Service</NavLink>
                            </li>

                        </ul>

                    </div>
                </div>
            </nav>


        </>)
}

export default Navbar