export default class PersonalInformationData{
    name: string
    surname: string

    static createEmpty(): PersonalInformationData{
        return{
            name: "",
            surname: ""
        } as PersonalInformationData
    }
}

export class PersonalInformationError{
    name: boolean
    surname: boolean

    static createEmpty(): PersonalInformationError{
        return{
            name: false,
            surname: false
        } as PersonalInformationError
    }
}