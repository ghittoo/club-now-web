"use client"

import style from "./DeleteAccountPage.module.css"
import Heading from "@/components/Heading/Heading"
import InputTextElement from "@/components/WrapperElement/NavigationMenu/Input/InputTextElement/InputTextElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import { URLs } from "@/utils/global"
import { useState } from "react"
import { useRouter } from "@/i18n/navigation"
import MainButtonElement from "@/components/WrapperElement/NavigationMenu/Input/ButtonElement/MainButtonElement/MainButtonElement"
import SecurityCodePage from "../SecurityCodePage/SecurityCodePage"
import { deleteToken, getToken } from "@/utils/actions_authentication"
import { useErrorBanner } from "../AppProviders/providers/ErrorBannerProvider"
import DeleteAccountData, { DeleteAccountError } from "@/types/Account/DeleteAccountData"
import { useInfoBanner } from "../AppProviders/providers/InfoBannerProvider"

// const api_getInitilizeDelete = `${URLs.backend}/api/Account/SendSecurityCode` //Invia il security code
// const api_deleteCondirmDelete = `${URLs.backend}/api/Account/DeleteAccount` //Conferma il security code ed elimina l'account

async function getInitilizeDeletie(): Promise<void> {
    // const token = await getToken()

    // const response = await fetch(api_getInitilizeDelete, {
    //     method: "GET",
    //     headers: {
    //         "Authorization": token
    //     }
    // })

    // if(response.ok){
    //     return

    // } else {
    //     throw {errorBanner: `${response.text()}`}
    // }

    await new Promise((resolve) => setTimeout(resolve, 500))
}

async function deleteCondirmDelete({ securityCode }: DeleteAccountData): Promise<void> {
    // const token = await getToken()

    // const response = await fetch(api_deleteCondirmDelete, {
    //     method: "DELETE",
    //     headers: {
    //         "Content-Type": "application/json",
    //         "Authorization": token
    //     },
    //     body: JSON.stringify(securityCode)
    // })

    // if(response.ok){
    //     return

    // } else {
    //     throw {errorBanner: `${await response.text()}`}
    // }

    await new Promise((resolve) => setTimeout(resolve, 500))
}

/**
 * Pagina di eliminazione dell'account generica sia per user che per owner. Gli step della 
 * procedura sono:
 * 
 * - InitilizeDelete, in cui l'utente scrive "Delete", preme invio e gli viene mandato il 
 *   securityCode per email 
 * 
 * - CondirmDelete, in cui l'utente inserisce il securityCode, preme invio, viene riportato 
 *   alla pagina di login e l'account viene eliminato
 */
export default function DeleteAccountPage({ path }) {
    const [fields, setFields] = useState<DeleteAccountData>(DeleteAccountData.createEmpty())
    const [errors, setErrors] = useState<DeleteAccountError>(DeleteAccountError.createEmpty())
    const { setErrorBannerMessage } = useErrorBanner()
    const { setInfoBannerMessage } = useInfoBanner()
    const [step, setStep] = useState<string>("initializeDelete")
    const [isPending, setIsPending] = useState<boolean>(false)
    const router = useRouter()

    function handleChange(e) {
        setFields(fields => ({
            ...fields,
            [e.target.name]: e.target.value
        }))

        // se presenti toglie i bordi rossi dalla field quando l'utente la modifica
        if (errors.deleteAccount === true) {
            setErrors({ deleteAccount: false })
        }
    }

    async function handleInitializeDelete() {
        try {
            if (fields.deleteAccount !== "Delete") {
                throw { errorBanner: "Invalid input, type \"Delete\" to delete your account" }
            }

            await getInitilizeDeletie()
            setStep("confirmDelete")

        } catch (error) {
            setErrors({ deleteAccount: true })
            setErrorBannerMessage(error.errorBanner)
        }
    }

    // La logica di verifica del codice è già all'interno del componente, questa è solo l'azione da eseguire in caso di successo
    async function handleConfirmDelete() {
        await deleteCondirmDelete(fields)
        await deleteToken()

        setInfoBannerMessage("Your account has been deleted. Thank you for being part of Club-Now.com")
        router.push("/")
    }

    if (step === "initializeDelete") {
        return (
            <>
                <Heading title="Delete account" path={path} />
                <form onSubmit={e => e.preventDefault()}>
                    <WrapperElement>
                        <NavigationMenu
                            title={<span>Type <span className={style.delete}>Delete</span> to proceed</span>}
                            description="By proceeding you will delete your account and all your data associated with it permanently. Proceed carefully."
                        >
                            <InputTextElement
                                name="deleteAccount"
                                placeholder="Delete"
                                handleChange={handleChange}
                                value={fields.deleteAccount}
                                error={errors.deleteAccount}
                                tailoredStyle={{ color: "var(--red)" }}
                            />
                        </NavigationMenu>
                        <MainButtonElement
                            text="Delete account"
                            icon={`${URLs.assets}/Icons/delete-account-white.svg`}
                            handleClick={async () => {
                                setIsPending(true)
                                await handleInitializeDelete()
                                setIsPending(false)
                            }}
                            pending={isPending}
                            tailoredStyle={{
                                backgroundColor: "var(--red)",
                                color: "var(--primary-text)"
                            }}
                        />
                    </WrapperElement>
                </form>
            </>
        )

    } else if (step === "confirmDelete") {
        return (
            <SecurityCodePage
                path={path}
                fields={fields}
                setFields={setFields}
                submitAction={handleConfirmDelete}
                resendVerificationCode={handleInitializeDelete}
            />
        )
    }
}