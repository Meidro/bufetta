import Image from 'next/image'
import {menuItems} from '@/data/menu'

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

export default function Assortment() {
    return (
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
                            <article className='menu-card' aria-labelledby={`menu-${item.id}`}>
                                <div className='menu-photo'>
                                    <Image
                                        src={`${basePath}${item.image}`}
                                        alt={item.alt}
                                        fill
                                        sizes='(max-width: 600px) calc(100vw - 40px), (max-width: 1000px) 50vw, 390px'
                                        className='menu-image'
                                    />
                                </div>

                                <div className='menu-card-body'>
                                    <p className='menu-category'>{item.category}</p>

                                    <h3 id={`menu-${item.id}`}>{item.name}</h3>
                                </div>
                            </article>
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
    )
}
