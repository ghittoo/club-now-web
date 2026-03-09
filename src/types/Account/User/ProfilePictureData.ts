export default class ProfilePictureData{
    pictureUrl: string

    static createEmpty(): ProfilePictureData{
        return{
            pictureUrl: ""
        } as ProfilePictureData
    }
}