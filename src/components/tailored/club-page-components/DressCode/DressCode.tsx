import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import style from "./DressCode.module.css"
import InformationElement from "@/components/WrapperElement/NavigationMenu/InformationElement/InfomrationElement"

interface DressCodeProps{
    dressCode: string
}

export default function DressCode({dressCode}: DressCodeProps){
    return(
        <NavigationMenu title="Dress code">
            <InformationElement 
                content={
                    <> 
                        The recommended dress code is: <span className={style.dressCode}>{dressCode}</span>.
                    </>
                }
                tailoredStyle={{backgroundColor: "var(--background-secondary)"}}
            />
        </NavigationMenu>
    )
}