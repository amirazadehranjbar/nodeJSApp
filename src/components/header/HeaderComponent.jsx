// region imports
import {Popover} from '@headlessui/react';
import HeaderMobile from "./mobile/HeaderMobile.jsx";
import HeaderDesktop from "./desktop/HeaderDesktop.jsx";

// endregion


function HeaderComponent() {
    return (
        <>
            <Popover as="header" className="bg-slate-500 pb-24">
                <HeaderDesktop/>

                <HeaderMobile/>
            </Popover>
        </>
    )
}

export default HeaderComponent
