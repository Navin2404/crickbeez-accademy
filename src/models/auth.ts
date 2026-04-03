export interface AdminInput {
    user_id     : string;
    fullname    : string;
    email       : string;
    password    : string;
    phone       : string;
    postal_code : string;
    lat         : string;
    lng         : string;
    address     : string;
    is_loggedIn : number;
    admin_id    : string;
}


export interface AdminSignInInput {
    username    : string;
    password    : string;
    admin_id    : string;
}

