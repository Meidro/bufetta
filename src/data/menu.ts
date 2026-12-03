export type MenuItem = {
    id: string
    name: string
    category: string
    thumbnail: string
    image: string
    alt: string
}

export const menuItems: MenuItem[] = [
    {
        id: 'syrniki',
        name: 'Сырники жареные',
        category: 'К завтраку',
        thumbnail: '/images/menu/syrniki-thumb.webp',
        image: '/images/menu/syrniki.webp',
        alt: 'Румяные сырники на подносе в витрине',
    },
    {
        id: 'cheesecake',
        name: 'Чизкейк',
        category: 'К чаю',
        thumbnail: '/images/menu/cheesecake-thumb.webp',
        image: '/images/menu/cheesecake.webp',
        alt: 'Порционные кусочки чизкейка в витрине',
    },
    {
        id: 'pancakes',
        name: 'Блины',
        category: 'К завтраку',
        thumbnail: '/images/menu/pancakes-thumb.webp',
        image: '/images/menu/pancakes.webp',
        alt: 'Стопка тонких румяных блинов',
    },
    {
        id: 'vareniki',
        name: 'Вареники с картошкой и капустой',
        category: 'К обеду',
        thumbnail: '/images/menu/vareniki-thumb.webp',
        image: '/images/menu/vareniki.webp',
        alt: 'Вареники в витрине кулинарии',
    },
    {
        id: 'rolls',
        name: 'Роллы в ассортименте',
        category: 'На ваш вкус',
        thumbnail: '/images/menu/rolls-thumb.webp',
        image: '/images/menu/rolls.webp',
        alt: 'Ассортимент роллов на подносе',
    },
    {
        id: 'krevetki',
        name: 'Креветки в темпуре',
        category: 'На ваш вкус',
        thumbnail: '/images/menu/krevetki-thumb.webp',
        image: '/images/menu/krevetki.webp',
        alt: 'Креветки в темпуре',
    },
]
