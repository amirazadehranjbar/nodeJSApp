import {PopoverBackdrop, PopoverButton, PopoverPanel} from "@headlessui/react";
import MenuMainSectionComponent from "./MenuMainSectionComponent.jsx";
import MenuUserSectionComponent from "./MenuUserSectionComponent.jsx";


function HeaderMobile() {
    return (
        <div className="lg:hidden">
            <PopoverBackdrop
                transition
                className="fixed inset-0 z-20 backdrop-blur-md duration-150 data-closed:opacity-0 data-enter:ease-out data-leave:ease-in"
            />

            <PopoverPanel
                focus
                transition
                className="absolute inset-x-0 top-0 z-30 mx-auto w-full max-w-3xl origin-top transform p-2 transition duration-150 data-closed:scale-95 data-closed:opacity-0 data-enter:ease-out data-leave:ease-in"
            >
                <div className="divide-y divide-gray-400 rounded-lg bg-slate-300 ring-4 shadow-lg ring-black/5">

                <MenuMainSectionComponent/>

                <MenuUserSectionComponent/>

                </div>
            </PopoverPanel>
        </div>
    )
}

export default HeaderMobile
