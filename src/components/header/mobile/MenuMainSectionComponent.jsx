import {PopoverButton} from "@headlessui/react";
import {XMarkIcon} from "@heroicons/react/24/outline";


function MenuMainSectionComponent() {
    return (
        <div className="pt-3 pb-2">

            <div className="flex items-center justify-between px-4">

                {/*region logo*/}
                <div>
                    <img
                        alt="Your Company"
                        src="/images/logo.png"
                        className="h-12 w-auto"
                    />
                </div>
                {/*endregion*/}


                {/*region close menu buttton*/}
                <div className="-mr-2">
                    <PopoverButton
                        className="relative inline-flex items-center justify-center rounded-md bg-white p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-500 focus:ring-2 focus:ring-indigo-500 focus:outline-hidden focus:ring-inset">
                        <span className="absolute -inset-0.5"/>
                        <span className="sr-only">Close menu</span>
                        <XMarkIcon aria-hidden="true" className="size-6"/>
                    </PopoverButton>
                </div>
                {/*endregion*/}
            </div>

            {/*region menu items*/}
            <div className="mt-3 space-y-1 px-2">
                <a
                    href="#"
                    className="block rounded-md px-3 py-2 text-base font-medium text-gray-900 hover:bg-gray-100 hover:text-gray-800"
                >
                    Home
                </a>
                <a
                    href="#"
                    className="block rounded-md px-3 py-2 text-base font-medium text-gray-900 hover:bg-gray-100 hover:text-gray-800"
                >
                    Profile
                </a>
                <a
                    href="#"
                    className="block rounded-md px-3 py-2 text-base font-medium text-gray-900 hover:bg-gray-100 hover:text-gray-800"
                >
                    Resources
                </a>
                <a
                    href="#"
                    className="block rounded-md px-3 py-2 text-base font-medium text-gray-900 hover:bg-gray-100 hover:text-gray-800"
                >
                    Company Directory
                </a>
                <a
                    href="#"
                    className="block rounded-md px-3 py-2 text-base font-medium text-gray-900 hover:bg-gray-100 hover:text-gray-800"
                >
                    Openings
                </a>
            </div>
            {/*endregion*/}
        </div>
    )
}

export default MenuMainSectionComponent
