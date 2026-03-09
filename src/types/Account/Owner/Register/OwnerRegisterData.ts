export default class OwnerRegisterData{
    email: string
    verifyEmail: string
    password: string
    verifyPassword: string
    terms: boolean
    privacy: boolean
    securityCode: string

    static createEmpty(): OwnerRegisterData{
        return{
            email: "",
            verifyEmail: "",
            password: "",
            verifyPassword: "",
            terms: false,
            privacy: false,
            securityCode: "",
        } as OwnerRegisterData
    }
}

export class OwnerRegisterError{
    email: boolean
    verifyEmail: boolean
    password: boolean
    verifyPassword: boolean
    terms: boolean
    privacy: boolean
    securityCode: boolean

    static createEmpty(): OwnerRegisterError{
        return{
            email: false,
            verifyEmail: false,
            password: false,
            verifyPassword: false,
            terms: false,
            privacy: false,
            securityCode: false,
        } as OwnerRegisterError
    }
}