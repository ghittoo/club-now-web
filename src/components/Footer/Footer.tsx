"use client"

import style from "@/components/Footer/Footer.module.css"
import NavigationMenu from "../WrapperElement/NavigationMenu/NavigationMenu"
import NavigationElement from "../WrapperElement/NavigationMenu/NavigationElement/NavigationElement"
import DividerElement from "../WrapperElement/NavigationMenu/DividerElement/DividerElement"
import ActionElement from "../WrapperElement/NavigationMenu/ActionElement/ActionElement"
import WrapperElement from "../WrapperElement/WrapperElement"
import SecodaryInformationElement from "../WrapperElement/NavigationMenu/Input/SecodaryInformationElement/SecodaryInformationElement"
import { cookiePolicyPage, privacyPolicyPage, termsOfServicePage, URLs } from "@/utils/global"
import { useTranslations } from "next-intl"

export default function Footer(){
    const t = useTranslations("footer")

    return(
        <footer className={style.footer}>
            <WrapperElement>
                <NavigationMenu title={t("consent.title")}>
                    <a href='#' className='iubenda-cs-preferences-link'>
                        <ActionElement 
                            handleClick={() => {}}
                            icon={`${URLs.assets}/Icons/club-preferences-white.svg`}
                            text={t("consent.privacyPreferences")}
                        />
                    </a>
                    <DividerElement />
                    <a href='#' className='iubenda-cs-uspr-link'>
                        <ActionElement 
                            handleClick={() => {}}
                            icon={`${URLs.assets}/Icons/privacy-policy-white.svg`}
                            text={t("consent.NoticeAtCollection")}                        
                        />
                    </a>
                </NavigationMenu>
                <NavigationMenu title={t("support.title")}>
                    <NavigationElement 
                        path="/more/support/contact-us"
                        icon={`${URLs.assets}/Icons/contact-us-white.svg`}
                        text={t("support.contactUs")}
                    />
                    <DividerElement />
                    <NavigationElement 
                        path="/more/support/faqs"
                        icon={`${URLs.assets}/Icons/faqs-white.svg`}
                        text={t("support.faqs")}
                    />
                    <DividerElement />
                    <NavigationElement 
                        path="/account/owner/register"
                        icon={`${URLs.assets}/Icons/club-registration-white.svg`}
                        text={t("support.registerClub")}
                    />
                </NavigationMenu>
                <NavigationMenu title={t("legal.title")}>
                    <NavigationElement 
                        path={privacyPolicyPage}
                        icon={`${URLs.assets}/Icons/privacy-policy-white.svg`}
                        text={t("legal.privacyPolicy")}
                    />
                    <DividerElement />
                    <NavigationElement 
                        path={cookiePolicyPage}
                        icon={`${URLs.assets}/Icons/cookie-on-white.svg`}
                        text={t("legal.cookiePolicy")}
                    />
                    <DividerElement />
                    <NavigationElement 
                        path={termsOfServicePage}
                        icon={`${URLs.assets}/Icons/terms-of-service-white.svg`}
                        text={t("legal.termsOfService")}
                    />
                </NavigationMenu>
                <NavigationMenu title={t("language.title")}>
                    <NavigationElement 
                        path="/more/language"
                        icon={`${URLs.assets}/Icons/globe.svg`}
                        text={t("language.changeLanguage")}
                    />
                </NavigationMenu>
                <NavigationMenu>
                    <SecodaryInformationElement 
                        title="Club-now"
                        description={t("rights.content")}
                    />
                </NavigationMenu>
            </WrapperElement>
        </footer>
    )
}