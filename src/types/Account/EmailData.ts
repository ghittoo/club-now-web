export default class EmailData{
    email: string
    verifyEmail: string
    securityCode: string

    static createEmpty(): EmailData{
        return{
            email: "",
            verifyEmail: "",
            securityCode: ""
        } as EmailData
    }
}

export class EmailError{
    email: boolean
    verifyEmail: boolean

    static createEmpty(): EmailError{
        return{
            email: false,
            verifyEmail: false,
        } as EmailError
    }
}