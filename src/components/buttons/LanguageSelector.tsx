'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Tooltip } from '@heroui/react'
import { useRouter, usePathname } from 'next/navigation'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
} from '@/components/ui/dropdown-menu'
import i18nConfig from './../../../i18nConfig'

type Locale = typeof i18nConfig.locales[number]

const langInfo: Record<Locale, { title: string; url: string }> = {
    en: { title: "English", url: "/icons/lang/american.svg" },
    es: { title: "Español", url: "/icons/lang/spanish.svg" },
    ua: { title: "Українська", url: "/icons/lang/ukrainian.svg" },
    'ar-AE': { title: "العربية", url: "/icons/lang/arabic.svg" },
    ru: { title: "Русский", url: "/icons/lang/russian.svg" },
}

// keeps the URL path in sync with next-i18n-router's own prefixing rules,
// regardless of which locale (if any) it's currently prefixed with
const localesPattern = new RegExp(`^/(${i18nConfig.locales.join('|')})(?=/|$)`)

// the default locale is never prefixed in the URL
function buildLocalizedHref(pathname: string, locale: Locale): string {
    const basePath = pathname.replace(localesPattern, '') || '/'
    return locale === i18nConfig.defaultLocale
        ? basePath
        : `/${locale}${basePath === '/' ? '' : basePath}`
}

// plain helper (not a component/hook): the React Compiler's purity rules
// only apply inside components/hooks, so a global write like this must
// live outside one to avoid a false-positive react-hooks/immutability error
function setLocaleCookie(locale: Locale) {
    const maxAge = 30 * 24 * 60 * 60 // 30 days, matches i18nConfig.cookieOptions
    document.cookie = `NEXT_LOCALE=${locale};max-age=${maxAge};path=/;SameSite=Lax`
}

// Round flag. The SVGs are square with padding, so the image is oversized by
// 4px on each side and cropped by the circle.
const Flag = ({ locale, size = 24 }: { locale: Locale; size?: number }) => (
    <span
        className='relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full'
        style={{ width: size, height: size }}
    >
        <Image
            alt=''
            src={langInfo[locale].url}
            width={size + 8}
            height={size + 8}
            className='absolute max-w-none'
            style={{ width: size + 8, height: size + 8, top: -4, left: -4 }}
        />
    </span>
)

const LanguageSelector = () => {
    const { i18n } = useTranslation()
    const router = useRouter()
    const currentPathname = usePathname()
    const [open, setOpen] = useState(false)

    // fall back to the default locale for any language i18next hasn't
    // settled into yet (first paint) or one outside our supported list
    const currentLocale: Locale = langInfo[i18n.language as Locale]
        ? (i18n.language as Locale)
        : i18nConfig.defaultLocale

    const handleLangChange = (newLocale: Locale) => {
        if (newLocale === currentLocale) return

        // set the cookie next-i18n-router reads on the server; path/sameSite/maxAge
        // must match i18nConfig.cookieOptions so client and server never disagree
        setLocaleCookie(newLocale)

        // update the client-side i18n instance immediately so the UI
        // reflects the new language without waiting on navigation
        i18n.changeLanguage(newLocale)

        const href = buildLocalizedHref(currentPathname, newLocale)

        // The default locale lives at the unprefixed URL ("/..."), which the
        // navbar's own links have already prefetched while the cookie still
        // pointed at the previous locale; the router cache then holds a redirect
        // back to it and a soft navigation lands on the old locale's URL. A full
        // navigation always uses the fresh cookie.
        if (newLocale === i18nConfig.defaultLocale) {
            window.location.assign(href)
            return
        }

        router.push(href)
    }

    return (
        // modal={false}: a modal menu locks page scroll and removes the page
        // scrollbar, which makes every fixed element (the navbar) stretch by
        // the scrollbar width while it is open.
        <DropdownMenu
            modal={false}
            open={open}
            onOpenChange={setOpen}
            dir={i18n.dir(currentLocale)}
        >
            <Tooltip
                content={langInfo[currentLocale].title}
                placement='bottom'
                delay={150}
                isDisabled={open}
                classNames={{ base: 'z-[9999]' }}
            >
                <DropdownMenuTrigger asChild>
                    <Button
                        variant='ghost'
                        size='icon'
                        aria-label={langInfo[currentLocale].title}
                        className='h-[32px] w-[32px] min-h-[32px] min-w-[32px] p-0
                            bg-[var(--background-2)]'
                    >
                        <Flag locale={currentLocale} />
                    </Button>
                </DropdownMenuTrigger>
            </Tooltip>
            <DropdownMenuContent
                align='end'
                sideOffset={14}
                aria-label='Langs'
                className='w-44 z-[9998] mx-2'
            >
                {i18nConfig.locales.map((locale: Locale) => (
                    <DropdownMenuItem
                        key={locale}
                        asChild
                        data-active={locale === currentLocale}
                    >
                        <Link
                            href={buildLocalizedHref(currentPathname, locale)}
                            // The target depends on the NEXT_LOCALE cookie, which only
                            // changes on click. A prefetch made before that would cache a
                            // redirect back to the current locale and break the switch.
                            prefetch={false}
                            onClick={(event) => {
                                event.preventDefault()
                                handleLangChange(locale)
                            }}
                            className='flex flex-row items-center gap-3.5'
                        >
                            <Flag locale={locale} />
                            <span>{langInfo[locale].title}</span>
                        </Link>
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

export default LanguageSelector
