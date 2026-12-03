import Image from 'next/image'
import Assortment from '@/components/Assortment'
import MobileVisitBar from '@/components/MobileVisitBar'
import StorefrontConcept from '@/components/StorefrontConcept'

export default function Home() {
    return (
        <>
            <a className='skip-link' href='#main'>
                Перейти к содержимому
            </a>

            <header className='header'>
                <div className='container header-inner'>
                    <a className='brand' href='#' aria-label='Буфетта - на главную'>
                        Буфетта<span>гастрокулинария</span>
                    </a>
                    <nav className='navigation' aria-label='Основная навигация'>
                        <a className='navigation-about' href='#about'>
                            О нас
                        </a>
                        <a className='navigation-contact' href='#contacts'>
                            Как нас найти <span aria-hidden='true'>↗</span>
                        </a>
                    </nav>
                </div>
            </header>

            <main id='main'>
                <section className='hero' aria-labelledby='hero-title'>
                    <div className='container hero-grid'>
                        <div className='hero-copy'>
                            <p className='eyebrow'>Ваша городская гастрокулинария</p>

                            <h1 id='hero-title'>
                                Знакомые вкусы.
                                <br />
                                Тёплые встречи.
                            </h1>

                            <p className='hero-description'>
                                «Буфетта» — место для вкусной паузы среди повседневных дел. Загляните познакомиться.
                            </p>

                            <div className='hero-actions'>
                                <a className='button button-primary' href='#contacts'>
                                    Как нас найти <span aria-hidden='true'>↗</span>
                                </a>
                                <a className='text-link' href='#assortment'>
                                    Познакомиться с Буфеттой
                                </a>
                            </div>

                            <p className='hero-note'>
                                Ростов-на-Дону · Пушкинская, 2
                                <br />
                                Ежедневно · 08:00–23:00
                            </p>
                        </div>

                        <div className='hero-visual'>
                            <div className='hero-photo'>
                                <Image
                                    src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/images/hero.webp`}
                                    alt='На столе — вареники, борщ, десерт и чашка чая'
                                    fill
                                    sizes='(max-width: 900px) calc(100vw - 40px), 500px'
                                    loading='eager'
                                    className='hero-image'
                                />
                            </div>

                            <div className='hero-photo-caption'>
                                <span>Буфетта</span>
                                <p>Для ваших вкусных пауз.</p>
                            </div>

                            <div className='stripes' aria-hidden='true' />
                        </div>
                    </div>
                </section>

                <Assortment />

                <section className='section' id='about' aria-labelledby='about-title'>
                    <div className='container about-grid'>
                        <div>
                            <p className='eyebrow'>Давайте знакомиться</p>
                            <h2 id='about-title'>
                                Буфетта.
                                <br />С теплом к вам.
                            </h2>
                        </div>

                        <div className='about-copy'>
                            <p>
                                Нам нравится идея места, куда можно заглянуть по пути, ненадолго отложить дела и выбрать
                                что-нибудь вкусное.
                            </p>
                            <p>
                                Именно такое настроение мы хотим передать в «Буфетте»: простое удовольствие от еды и тёплой
                                встречи.
                            </p>
                        </div>
                    </div>
                </section>

                <section className='section contacts' id='contacts' aria-labelledby='contacts-title'>
                    <div className='container'>
                        <div className='contacts-grid'>
                            <div>
                                <p className='eyebrow'>Буфетта на Доломановском</p>

                                <h2 id='contacts-title'>Как нас найти</h2>

                                <p className='section-description'>
                                    Наш адрес — Ростов-на-Дону, Доломановский пер., 19. Ниже показываем концепцию будущего
                                    оформления входа.
                                </p>

                                <div className='hero-actions'>
                                    <a
                                        className='button button-primary'
                                        href={
                                            'https://yandex.ru/maps/?mode=routes&rtext=~' +
                                            encodeURIComponent('Ростов-на-Дону, Доломановский пер., 19')
                                        }
                                        target='_blank'
                                        rel='noopener noreferrer'
                                    >
                                        Построить маршрут
                                        <span aria-hidden='true'>↗</span>
                                    </a>
                                </div>
                            </div>

                            <dl className='contact-details'>
                                <div>
                                    <dt>Адрес</dt>
                                    <dd>
                                        Ростов-на-Дону,
                                        <br />
                                        пер. Доломановский, 19
                                    </dd>
                                </div>

                                <div>
                                    <dt>Часы работы</dt>
                                    <dd>
                                        Ежедневно, <time dateTime='08:00'>08:00</time>
                                        {' — '}
                                        <time dateTime='23:00'>23:00</time>
                                    </dd>
                                </div>

                                <div>
                                    <dt>Входная группа</dt>
                                    <dd>В процессе строительства</dd>
                                </div>
                            </dl>
                        </div>

                        <StorefrontConcept />
                    </div>
                </section>
            </main>

            <footer className='footer'>
                <div className='container footer-inner'>
                    <a className='footer-brand' href='#'>
                        Буфетта
                    </a>
                    <p>Гастрокулинария · Ждём в гости</p>
                </div>
            </footer>

            <MobileVisitBar />
        </>
    )
}
