import type {Metadata, Viewport} from 'next'
import './globals.css'

export const metadata: Metadata = {
    title: 'Буфетта — гастрокулинария в Ростове-на-Дону',
    description:
        'Гастрокулинария «Буфетта»: Ростов-на-Дону, ул. Пушкинская, 2. Работаем ежедневно с 08:00 до 23:00. Загляните в гости!',
}

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    viewportFit: 'cover',
    themeColor: '#fbf3e4',
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang='ru'>
            <body>{children}</body>
        </html>
    )
}
