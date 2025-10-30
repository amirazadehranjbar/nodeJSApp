import {useDispatch, useSelector} from "react-redux";
import {useEffect} from "react";
import {useParams} from "react-router";
import {filterByCategory, getCategories, getProducts, setSelectedCategory} from "../../redux/feature/productReducer.js";
import GalleryWithSlider from "./GalleryWithSlider.jsx";

function ProductsInCategory() {
    const {categoryId} = useParams();

    const {
        filteredData,
        selectedCategoryName,
        selectedCategoryID,
        isLoading
    } = useSelector(state => state.productReducer);

    const dispatch = useDispatch();

    useEffect(() => {
        const loadData = async () => {
            await dispatch(getCategories());
            await dispatch(getProducts());

            if (categoryId) {
                dispatch(setSelectedCategory(categoryId));
                dispatch(filterByCategory(categoryId));
            }
        };

        loadData();
    }, [dispatch, categoryId]);

    if (isLoading) {
        return <div className="text-center text-2xl p-8">loadin ....</div>;
    }

    return (
        <div className="p-8">
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900">
                    {selectedCategoryName || "category"}
                </h1>
                <p className="text-sm text-gray-500 mt-2">
                    Category ID: {selectedCategoryID}
                </p>
            </div>

            {filteredData.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredData.map((product) => (
                        <div
                            key={product._id}
                            className="bg-white rounded-lg shadow-sm p-6 border border-gray-200"
                        >
                            {/* sent product ID for creating uniqe ID*/}
                            <GalleryWithSlider
                                images={product.images}
                                productId={product._id}
                            />
                            <h3 className="text-lg font-semibold text-gray-900 mt-4">
                                {product.name}
                            </h3>
                            <p className="text-gray-600 mt-2">
                                price: ${product.price}
                            </p>
                        </div>
                    ))}
                </div>
            ) : (
                <p className="text-gray-500 text-center">
                    not found products
                </p>
            )}
        </div>
    )
}

export default ProductsInCategory;