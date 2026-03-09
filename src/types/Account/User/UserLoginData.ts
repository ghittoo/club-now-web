export default class UserLoginData{
    email: string
    password: string
    securityCode: string

    static createEmpty(): UserLoginData {
        return{
            email: "",
            password: "",
            securityCode: ""
        } as UserLoginData
    }
}

export class UserLoginError{
    email: boolean
    password: boolean

    static createEmpty(): UserLoginError {
        return{
            email: false,
            password: false,
        } as UserLoginError
    }
} 
