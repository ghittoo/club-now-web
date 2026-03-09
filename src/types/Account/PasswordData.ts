export default class PasswordData{
    securityCode: string
    newPassword: string
    verifyNewPassword: string

    static createEmpty(): PasswordData{
        return{
            securityCode: "",
            newPassword: "",
            verifyNewPassword: ""
        } as PasswordData
    }
}