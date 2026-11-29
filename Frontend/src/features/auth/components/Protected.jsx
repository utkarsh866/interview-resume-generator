import { useAuth } from "../hooks/useAuth";
import { Navigate, useLocation } from "react-router";
import React from 'react'
import PinkLoader from "../../../components/PinkLoader.jsx";
import LoadingScreen from "../../interview/components/LoadingScreen.jsx";

const Protected = ({children}) => {
    const { loading, user } = useAuth();
    const location = useLocation();

    if (loading) {
        if (location.pathname.startsWith("/interview/")) {
            return <LoadingScreen title="Loading..." subtitle="" />;
        }
        return <PinkLoader />;
    }

    if (!user) {
        return <Navigate to={'/login'} replace />;
    }

    return children;
}

export default Protected
