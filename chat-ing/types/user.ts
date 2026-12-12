import { ImageSourcePropType } from "react-native";

export type CountryCode =
    | "+91"
    | "+1"
    | "+44"
    | "+61"
    | "+81"
    | "+49"
    | "+33"
    | "+971"
    | "+92"
    | "+880"
    | "+977"
    | "+94"
    | "+86"
    | "+82"
    | "+7"
    | "+55"
    | "+27"
    | "+39"
    | "+34"
    | "+63";

export interface User {
    phone_number?: string;
    display_name?: string;
    country_code?: CountryCode;
    date_of_birth?: string | Date | null;
    description?: string;
    profile_image?: string | ImageSourcePropType | null;
}