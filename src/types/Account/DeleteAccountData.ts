export default class DeleteAccountData{
    deleteAccount: string
    securityCode: string

    static createEmpty(): DeleteAccountData{
        return{
            deleteAccount: "",
            securityCode: ""
        } as DeleteAccountData
    }
}

export class DeleteAccountError{
    deleteAccount: boolean

    static createEmpty(): DeleteAccountError{
        return{
            deleteAccount: false,
        } as DeleteAccountError
    }
}