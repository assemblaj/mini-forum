import { Outlet } from "react-router-dom";
import ForumAppBar from './ForumAppBar';

export default function Layout() {
    return (
        <>
            <ForumAppBar />
            <Outlet />        
        </>
    );
}
