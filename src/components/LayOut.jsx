// region imports
import MainComponent from "./main/MainComponent.jsx";
import FooterComponent from "./footer/FooterComponent.jsx";
import HeaderComponent from "./header/HeaderComponent.jsx";
// endregion

export default function LayOut() {
    return (
        <>
            <div className="min-h-full">
                <HeaderComponent/>
                <MainComponent/>
                <FooterComponent/>
            </div>
        </>
    )
}