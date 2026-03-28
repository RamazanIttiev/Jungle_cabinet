'use client'

import { type FC, type JSX } from 'react'
import { type LinkProps as NextLinkProps, default as NextLink } from 'next/link'

export interface LinkProps extends NextLinkProps, Omit<JSX.IntrinsicElements['a'], 'href'> {}

export const Link: FC<LinkProps> = ({ className, onClick, href, ...rest }) => {
    return <NextLink {...rest} href={href} onClick={onClick} className={className} />
}
