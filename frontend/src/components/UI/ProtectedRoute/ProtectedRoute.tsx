
import type {FC, PropsWithChildren} from "react";
import {Navigate} from "react-router-dom";

interface Props extends PropsWithChildren{
   isAllowed: boolean | null;
}

const ProtectedRoute:FC<Props> = ({isAllowed,children}) => {
    if (!isAllowed) {
        return <Navigate to='/login'/>
    }
    return children;



};

export default ProtectedRoute;