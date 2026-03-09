export default class UserRegisterData{
    email: string
    verifyEmail: string
    password: string
    verifyPassword: string
    name: string
    surname: string
    gender: string
    date: string
    terms: boolean
    privacy: boolean
    securityCode: string

    static createEmpty(): UserRegisterData{
        return{
            email: "",
            verifyEmail: "",
            password: "",
            verifyPassword: "",
            name: "",
            surname: "",
            gender: "",
            date: new Date().toISOString().split('T')[0],
            terms: false,
            privacy: false,
            securityCode: "",
        } as UserRegisterData
    }
}

export class UserRegisterError{
    email: boolean
    verifyEmail: boolean
    password: boolean
    verifyPassword: boolean
    name: boolean
    surname: boolean
    gender: boolean
    date: boolean
    terms: boolean
    privacy: boolean
    securityCode: boolean

    static createEmpty(): UserRegisterError{
        return{
            email: false,
            verifyEmail: false,
            password: false,
            verifyPassword: false,
            name: false,
            surname: false,
            gender: false,
            date: false,
            terms: false,
            privacy: false,
            securityCode: false,
        } as UserRegisterError
    }
}