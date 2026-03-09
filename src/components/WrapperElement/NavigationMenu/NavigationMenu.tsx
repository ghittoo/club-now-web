import style from "./NavigationMenu.module.css"

interface NavigationMenuProps{
    children: React.ReactNode, 
    title?: string | React.ReactNode, 
    description?: string | React.ReactNode, 
    tailoredStyle?: React.CSSProperties
}

export default function NavigationMenu({children, title, description, tailoredStyle}: NavigationMenuProps){
    return(
        <div className={style.container}>
            { title && 
                <h4>{title}</h4>
            }
            <div className={style.navigation} style={tailoredStyle}>
                {children}
            </div>
            { description &&    // se non c'è una descrizione l'elemento non viene nenache messo così non viene messo il gap del div
                <p className={style.description}>
                    {description}
                </p>
            }
        </div>
    )
}