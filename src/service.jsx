import { useNavigate } from "react-router-dom"


const Service = () => {
    //2

    const nav = useNavigate()


    const GoBack=()=>{
        nav(-1)
    }


    const GoForward=()=>{
        nav(1)
    }

    return (
        <>

            <h1>Services Page</h1>

            <hr />


            <button className="btn btn-primary fw-bold"  onClick={()=>nav('/contact')}>Go Contact</button>

            <button className="btn mx-3 btn-danger"  onClick={()=>GoBack()}>Go Back</button>
            <button className="btn mx-3 btn-secondary"  onClick={()=>GoForward()}>Go Forward</button>
            <button className="btn mx-3 btn-dark" onClick={()=>nav(-2)}>Go +-</button>


        </>)
}

export default Service