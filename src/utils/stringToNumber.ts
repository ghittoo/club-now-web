/** 
 * Permette di convertire un numero ricavato da un input field html, e quindi 
 * sottoforma di stringa, in un numero intero o decimale gestendo la possibile 
 * differenza del separatore dei numeri decimali quello di default è . quindi
 * se incontro , lo sostituirò in .
 */
export default function stringToNumber(rawInput: string): number{
    if(typeof rawInput !== "string"){
        throw new TypeError("Invalid input type")
    }

    let result: number

    if(rawInput.includes(','))
        result = Number(rawInput.replace(',', '.'))
    else 
        result = Number(rawInput)

    if(isNaN(result))
        throw new TypeError("The input provided is not a valid number")

    return result
}
