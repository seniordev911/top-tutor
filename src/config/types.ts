import { ReactNode } from "react";

export interface RouteType {
    path: string;
    title: string;
    isMenuLinked: boolean;
    type: string;
}