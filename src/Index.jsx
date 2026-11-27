import { Outlet } from "react-router-dom";
import Navigation from "./modules/Navigation";
import Footer from "./modules/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export default function Index() {
    return (
        <>
            <Navigation />
            <Outlet />
            <Footer />
            <WhatsAppButton />
        </>
    );
}
