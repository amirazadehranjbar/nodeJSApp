import CategoryList from "../productComponents/CtegoryList.jsx";


function MainComponent() {
    return (
        <main className="-mt-24 pb-8">
            <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:max-w-7xl lg:px-8">
                <h1 className="sr-only">Page title</h1>
                {/* main 3 column grid */}
                <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3 lg:gap-8">
                    {/* Left column */}
                    <div className="grid grid-cols-1 gap-4 lg:col-span-2">
                        <section aria-labelledby="section-1-title">
                            <h2 id="section-1-title" className="sr-only">
                                Section title
                            </h2>


                            <div className="overflow-hidden rounded-md bg-white shadow-sm">

                                <CategoryList/>

                            </div>



                        </section>
                    </div>

                    {/* Right column */}
                    <div className="grid grid-cols-1 gap-4">
                        <section aria-labelledby="section-2-title">
                            <h2 id="section-2-title" className="sr-only">
                                Section title
                            </h2>
                            <div className="overflow-hidden rounded-lg bg-white shadow-sm">
                                <div className="p-6">Right - second</div>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </main>
    )
}

export default MainComponent
