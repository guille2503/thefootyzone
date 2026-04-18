import { createBrowserRouter, Navigate } from "react-router";
import { FootZoneLayout } from "./thefootyzone/FootZoneLayout";
import { HomePage } from "./thefootyzone/home/pages/HomePage";

export const appRouter = createBrowserRouter([
    //Main routes
    {
        path: '/',
        element: <FootZoneLayout/>,
        children : [
            {
                index: true,
                element: <HomePage />
            },
        ]
    },
    {
        path: '*',
        element: <Navigate to="/" />
    }
])