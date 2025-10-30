// region imports
import {Popover} from '@headlessui/react';
import HeaderMobile from "./HeaderMobile.jsx";
import HeaderDesktop from "./HeaderDesktop.jsx";

// endregion


function HeaderComponent() {
    return (
        <>
            <Popover as="header" className="bg-indigo-600 pb-24">
                <HeaderDesktop/>

                <HeaderMobile/>
            </Popover>
        </>
    )
}

export default HeaderComponent
