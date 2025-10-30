// src/components/CategoriesCards.jsx
import {DocumentMagnifyingGlassIcon} from '@heroicons/react/20/solid'
import {useDispatch, useSelector} from "react-redux";
import {useEffect} from "react";
import {filterByCategory, getProducts, setSelectedCategory} from "../../redux/feature/productReducer.js";
import {useNavigate} from "react-router";


export default function CategoriesCards({categories}) {

    const dispatch = useDispatch();

    const navigate = useNavigate();

    // get filtered data from state
    const {filteredData, selectedCategoryId , selectedCategoryName} = useSelector(state => state.productReducer);

    // get all data
    useEffect(() => {
        dispatch(getProducts());
    }, [dispatch]);


    return (

        <ul role="list" className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {categories.map((category) => (
                <li
                    key={category._id}
                    className="col-span-1 flex flex-col divide-y divide-gray-500 rounded-lg bg-white text-center shadow-sm"
                >


                    <div className="flex flex-1 flex-col p-8 bg-fuchsia-200 rounded-md mb-2">
                        <img alt="" src={category.icon} className="mx-auto size-32 shrink-0 rounded-full border"/>
                        <h3 className="mt-6 text-sm font-medium text-gray-900">{category.name}</h3>
                        <dl className="mt-1 flex grow flex-col justify-between">
                            <dt className="sr-only">Title</dt>
                            {/*<dd className="text-sm text-gray-500">{category.name}</dd>*/}
                            <dt className="sr-only">Role</dt>
                            <dd className="mt-3">
                <span
                    className="inline-flex items-center rounded-full bg-fuchsia-100 px-2 py-1 text-xs font-medium text-gray-600 ring-1 ring-fuchsia-300 ring-inset">
                  category
                </span>
                            </dd>
                        </dl>
                    </div>


                    <div>
                        <div className="-mt-px flex divide-x divide-fuchsia-400">
                            <div className="flex w-0 flex-1 bg-fuchsia-200 rounded-md">
                                <button
                                    className="relative -mr-px inline-flex w-0 flex-1 items-center justify-center gap-x-3 rounded-bl-lg border border-transparent py-4 text-sm font-semibold text-gray-900"
                                    onClick={() => {
                                        dispatch(filterByCategory(category._id));
                                        dispatch(setSelectedCategory(category._id));
                                        navigate(`/products/${category._id}`);

                                    }}
                                >
                                    <DocumentMagnifyingGlassIcon aria-hidden="true"
                                                                 className="size-5 text-gray-400"/>
                                    see category
                                </button>
                            </div>
                        </div>
                    </div>


                </li>
            ))}
        </ul>

    )
}
