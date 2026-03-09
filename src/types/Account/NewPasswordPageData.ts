export default class NewPasswordPageError{
    newPassword: boolean
    verifyNewPassword: boolean

    static createEmpty(): NewPasswordPageError{
        return{
            newPassword: false,
            verifyNewPassword: false
        } as NewPasswordPageError
    }
}