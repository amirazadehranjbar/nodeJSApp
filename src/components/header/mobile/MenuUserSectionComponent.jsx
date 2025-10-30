
// region data
import {BellIcon} from "@heroicons/react/24/outline";

const user = {
    name: 'amir azadeh ranjbar',
    email: 'amirazadehranjbar@gmail.com',
    imageUrl:
        "https://www.citypng.com/public/uploads/preview/transparent-hd-white-male-user-profile-icon-701751695035030pj3izxn7kh.png",
}
const userNavigation = [
    {name: 'Your Profile', href: '#'},
    {name: 'Settings', href: '#'},
    {name: 'Sign out', href: '#'},
]
// endregion


function MenuUserSectionComponent() {
    return (
        <div className="pt-4 pb-2">

            <div className="flex items-center px-5">
                <div className="shrink-0">
                    <img alt="" src={user.imageUrl} className="size-10 rounded-full"/>
                </div>
                <div className="ml-3 min-w-0 flex-1">
                    <div className="truncate text-base font-medium text-gray-800">{user.name}</div>
                    <div className="truncate text-sm font-medium text-gray-500">{user.email}</div>
                </div>
                <button
                    type="button"
                    className="relative ml-auto shrink-0 rounded-full bg-white p-1 text-gray-400 hover:text-gray-500 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-hidden"
                >
                    <span className="absolute -inset-1.5"/>
                    <span className="sr-only">View notifications</span>
                    <BellIcon aria-hidden="true" className="size-6"/>
                </button>
            </div>


            <div className="mt-3 space-y-1 px-2">
                {userNavigation.map((item) => (
                    <a
                        key={item.name}
                        href={item.href}
                        className="block rounded-md px-3 py-2 text-base font-medium text-gray-900 hover:bg-gray-100 hover:text-gray-800"
                    >
                        {item.name}
                    </a>
                ))}
            </div>
        </div>
    )
}

export default MenuUserSectionComponent
