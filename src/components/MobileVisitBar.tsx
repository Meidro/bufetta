const routeUrl = 'https://yandex.ru/maps/?mode=routes&rtext=~' + encodeURIComponent('Ростов-на-Дону, Доломановский пер., 19')

export default function MobileVisitBar() {
    return (
        <aside className='mobile-visit' aria-label='Как добраться до Буфетты'>
            <div className='mobile-visit-inner'>
                <div className='mobile-visit-info'>
                    <p className='mobile-visit-address'>Доломановский пер., 19</p>
                    <p className='mobile-visit-hours'>Ежедневно · 08:00–23:00</p>
                </div>

                <a
                    className='button button-primary mobile-visit-button'
                    href={routeUrl}
                    target='_blank'
                    rel='noopener noreferrer'
                    aria-label='Построить маршрут до Буфетты в Яндекс Картах, новая вкладка'
                >
                    Маршрут
                    <span aria-hidden='true'>↗</span>
                </a>
            </div>
        </aside>
    )
}
