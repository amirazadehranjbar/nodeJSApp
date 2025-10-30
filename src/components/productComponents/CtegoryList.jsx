import {useDispatch, useSelector} from "react-redux";
import {useEffect} from "react";
import CategoriesCards from "../CategoriesCards.jsx";
import {getCategories} from "../../redux/feature/productReducer.js";

function CategoryList() {

    const {categories , isLoading , isError } = useSelector(state=>state.productReducer);

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(getCategories());
    }, [dispatch]);

    return (
        <div>
            {isError && (<div className="text-4xl text-red-600 font-bold"> Error </div>)}

            {isLoading && (<div className="text-4xl text-sky-500">is loadin ....</div>)}

            {categories && (<CategoriesCards categories={categories}/>)}
        </div>
    )
}

export default CategoryList
