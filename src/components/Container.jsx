import Navbar from "./Navbar/Navbar";
import ProductListContainer from "./ProductListContainer/ProductListContainer";

function Container (props){
    console.log("props")
    return(
        <div>
            <Navbar/>
            <p> {props.saludo} </p>
            <ProductListContainer/>
        </div>
    )
}

export default Container;