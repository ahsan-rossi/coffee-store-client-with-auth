import { Outlet } from "react-router-dom";
import ShortHeader from "../components/ShortHeader";
import Footer from "../components/Footer";

const FormLayout = () => {
    return (
        <div>
            <ShortHeader/>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default FormLayout;