import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import BannerElement from "@/components/WrapperElement/NavigationMenu/BannerElement/BannerElement"


export default function CheckoutBar(){
    return(
        <NavigationMenu>
            <BannerElement message={"Online booking is currently not available"} />
        </NavigationMenu>
    )
}