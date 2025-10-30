import {useDispatch, useSelector} from "react-redux";
import {getProducts} from "../../redux/feature/productReducer.js";
import {useEffect} from "react";

function ProductList() {

    const dispatch = useDispatch();
    const {data, isLoading, isError} = useSelector(state => state.productReducer);

    // Fetch products when component mounts
    useEffect(() => {
        dispatch(getProducts());
    }, [dispatch]);




    return (
        <div className="bg-violet-300 p-2">

            {isError && (<div className="text-4xl text-red-600 font-bold"> Error </div>)}

            {isLoading && (<div className="text-4xl text-sky-500">is loadin ....</div>)}

            {data && (
                <div>
                    {data.map((d,index)=>{
                        return (<div key={index}>{d.name}</div>);
                    })}
                </div>
            )}

        </div>
    )
}

export default ProductList
