import { Outlet } from "react-router-dom"

const MainPage = () =>{
    return(
        <div className="p-5">
            <Outlet/>
        </div>
    )
}
export default MainPage