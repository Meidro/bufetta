'use client'

import Image from 'next/image'
import {useEffect, useRef, useState} from 'react'
import {menuItems, type MenuItem} from '@/data/menu'

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

export default function Assortment() {
    const dialogRef = useRef<HTMLDialogElement>(null)
    const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null)

    useEffect(() => {
        if (!selectedItem) return

        const dialog = dialogRef.current
        if (!dialog) return

        const previousOverflow = document.body.style.overflow

        dialog.showModal()
        document.body.style.overflow = 'hidden'

        return () => {
            document.body.style.overflow = previousOverflow

            if (dialog.open) {
                dialog.close()
            }
        }
    }, [selectedItem])

    function closeProduct() {
        dialogRef.current?.close()
    }

    return (
        <>
            <section className='section assortment' id='assortment' aria-labelledby='assortment-title'>
                <div className='container'>
                    <p className='eyebrow'>На витрине Буфетты</p>

                    <h2 id='assortment-title'>Что-нибудь вкусное — для вас.</h2>

                    <p className='section-description'>
                        Сырники к завтраку, вареники к обеду или чизкейк к чаю — выбирайте повод заглянуть.
                    </p>

                    <ul className='menu-grid'>
                        {menuItems.map(item => (
                            <li key={item.id}>
                                <button
                                    type='button'
                                    className='menu-card menu-card-button'
                                    onClick={() => setSelectedItem(item)}
                                    aria-label={`Посмотреть: ${item.name}`}
                                    aria-haspopup='dialog'
                                >
                                    <span className='menu-photo'>
                                        <Image
                                            src={`${basePath}${item.thumbnail}`}
                                            alt={item.alt}
                                            fill
                                            sizes='(max-width: 600px) calc(100vw - 40px), (max-width: 1000px) 50vw, 390px'
                                            className='menu-image'
                                        />

                                        <span className='menu-photo-hint' aria-hidden='true'>
                                            Посмотреть ↗
                                        </span>
                                    </span>

                                    <span className='menu-card-body'>
                                        <span className='menu-category'>{item.category}</span>

                                        <span className='menu-card-title'>{item.name}</span>
                                    </span>
                                </button>
                            </li>
                        ))}
                    </ul>

                    <div className='menu-bottom'>
                        <p className='menu-note'>
                            Здесь — часть нашего ассортимента. Актуальные цены и наличие уточняйте в магазине.
                        </p>

                        <a className='text-link' href='#contacts'>
                            Заглянуть в Буфетту
                            <span aria-hidden='true'> ↗</span>
                        </a>
                    </div>
                </div>
            </section>

            <dialog
                ref={dialogRef}
                className='product-dialog'
                aria-labelledby='product-dialog-title'
                onClose={() => setSelectedItem(null)}
                onClick={event => {
                    // Закрываем только при нажатии за пределами окна.
                    if (event.target !== event.currentTarget) return

                    const rect = event.currentTarget.getBoundingClientRect()

                    const outside =
                        event.clientX < rect.left ||
                        event.clientX > rect.right ||
                        event.clientY < rect.top ||
                        event.clientY > rect.bottom

                    if (outside) closeProduct()
                }}
            >
                {selectedItem && (
                    <div className='product-content'>
                        <button
                            type='button'
                            className='product-close'
                            onClick={closeProduct}
                            aria-label='Закрыть карточку блюда'
                            autoFocus
                        >
                            <span aria-hidden='true'>×</span>
                        </button>

                        <div className='product-photo'>
                            <Image
                                src={`${basePath}${selectedItem.image}`}
                                alt={selectedItem.alt}
                                fill
                                sizes='(max-width: 760px) 94vw, 720px'
                                className='product-image'
                            />
                        </div>

                        <div className='product-info'>
                            <p className='eyebrow'>{selectedItem.category}</p>

                            <h2 id='product-dialog-title'>{selectedItem.name}</h2>

                            <p className='product-description'>
                                Познакомьтесь с ассортиментом в «Буфетте». Наличие, цену и состав блюда уточняйте в магазине.
                            </p>

                            <div className='product-address'>
                                <p>Ростов-на-Дону, Пушкинская, 2</p>
                                <p>Ежедневно · 08:00–23:00</p>
                            </div>

                            <button type='button' className='button button-primary product-back' onClick={closeProduct}>
                                Вернуться к ассортименту
                            </button>
                        </div>
                    </div>
                )}
            </dialog>
        </>
    )
}
