export class RatingAndReviewData{
    rating: 1 | 2 | 3 | 4 | 5 | null
    review: string | null

    static createEmpty(): RatingAndReviewData{
        return{
            rating: null,
            review: ""
        } as RatingAndReviewData
    }
}

export class RatingAndReviewError{
    rating: boolean

    static createEmpty(): RatingAndReviewError{
        return{
            rating: false,
        } as RatingAndReviewError
    }
} 