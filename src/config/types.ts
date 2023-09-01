import { ReactNode } from "react";

export interface RouteType {
    label: string;
    subjectMenu?: ISubjectMenuLevel1[]
}

interface ISubjectMenuLevel1 {
    label: string;
    subjectMenu?: ISubjectMenuLevel2[];
}

interface ISubjectMenuLevel2 {
    label: string;
    subjectMenu?: ISubjectMenuLevel3[];
}

interface ISubjectMenuLevel3 {
    label: string;
}