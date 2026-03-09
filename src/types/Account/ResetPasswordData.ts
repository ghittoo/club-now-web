export default class ResetPasswordData{
    email: string
    securityCode: string
    newPassword: string
    verifyNewPassword: string

    static createEmpty(): ResetPasswordData{
        return{
            email: "",
            securityCode: "",
            newPassword: "",
            verifyNewPassword: ""
        } as ResetPasswordData
    }
}

export class ResetPasswordError{
    email: boolean

    static createEmpty(): ResetPasswordError{
        return{
            email: false,
        } as ResetPasswordError
    }
}