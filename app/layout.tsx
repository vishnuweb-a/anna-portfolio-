import type { Metadata } from 'next'
import './globals.css'
import { profile } from '@/content'
import { Header, Footer } from '@/components/chrome'
import { Motion } from '@/components/motion'
export const metadata: Metadata = { title:{default:profile.name+' — Film, IP & Business Strategy',template:'%s | '+profile.name},description:profile.intro,robots:{index:!profile.review,follow:!profile.review},...(profile.siteUrl ? {metadataBase:new URL(profile.siteUrl),openGraph:{title:profile.name,description:profile.intro,type:'website',images:['/images/portrait-768.webp']}} : {})}
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a><Header/><main id="main">{children}</main><Footer/><Motion/></body></html>}
