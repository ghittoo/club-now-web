import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import style from "./MusicGenres.module.css"
import InformationElement from "@/components/WrapperElement/NavigationMenu/InformationElement/InfomrationElement"
import { Fragment, JSX } from "react"
import { randomUUID } from "crypto"

interface MusicGenresProps{
    musicGenres: string[]
}

export default function MusicGenres({musicGenres}: MusicGenresProps){
    function genresToString(musicGenres: string[]): JSX.Element[]{
        const element: JSX.Element[] = []

        musicGenres.forEach((musicGenre, idx) => {
            if (idx !== 0 && idx !== musicGenres.length - 1){
                element.push(<Fragment key={randomUUID()}>{", "}</Fragment>)

            } else if (idx !== 0 && idx === musicGenres.length - 1){
                element.push(<Fragment key={randomUUID()}>{" and "}</Fragment>)
            }
        
            element.push(<span className={style.emphasis} key={randomUUID()}>{musicGenre}</span>)
        })

        return element
    }

    return(
        <NavigationMenu title="Music genres">
            <InformationElement 
                content={
                    <> { (musicGenres.length === 1) 
                            ? "The club’s featured music genre is: " 
                            : "The club’s featured music genres are: "
                        }
                        {genresToString(musicGenres)}.
                    </>
                }
                tailoredStyle={{backgroundColor: "var(--background-secondary)"}}
            />
        </NavigationMenu>
    )
}