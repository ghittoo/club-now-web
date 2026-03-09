export class SecurityCodePageError{
    securityCode: boolean

    static createEmpty(): SecurityCodePageError{
        return{
            securityCode: false,
        } as SecurityCodePageError
    }
}