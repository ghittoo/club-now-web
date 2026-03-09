/**
 * This function formats the decimal part of the price, if the price has at least 1 decimal digit this 
 * function adds to the number 2 decimal digits, otherwise if the number does not have any decimal digit 
 * the function just removes them.
 * 
 * It also manages automaticaly the choice for the decimal separator, the choice is based on the browser 
 * language and zone. 
 */
export default function priceFormatter(price: number): string {
    const isInteger = Number.isInteger(price)
        
    const formatter = new Intl.NumberFormat(undefined, { //lascio undefinde così è in automatico l browser ad impostare il formato di numeri decimali del client
        style: 'decimal',
        minimumFractionDigits: isInteger ? 0 : 2,
        maximumFractionDigits: isInteger ? 0 : 2
    })
    
    return formatter.format(price)
}