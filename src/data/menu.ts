export type MenuItem = {
    id: string
    name: string
    category: string
    image: string
    alt: string
}

export const menuItems: MenuItem[] = [
    {
        id: 'syrniki',
        name: 'Сырники жареные',
        category: 'К завтраку',
        image: '/images/menu/syrniki.jpg',
        alt: 'Румяные сырники на подносе в витрине',
    },
    {
        id: 'cheesecake',
        name: 'Чизкейк',
        category: 'К чаю',
        image: '/images/menu/cheesecake.jpg',
        alt: 'Порционные кусочки чизкейка в витрине',
    },
    {
        id: 'pancakes',
        name: 'Блины',
        category: 'К завтраку',
        image: '/images/menu/pancakes.jpg',
        alt: 'Стопка тонких румяных блинов',
    },
    {
        id: 'vareniki',
        name: 'Вареники с картошкой и капустой',
        category: 'К обеду',
        image: '/images/menu/vareniki.jpg',
        alt: 'Вареники в витрине кулинарии',
    },
    {
        id: 'rolls',
        name: 'Роллы в ассортименте',
        category: 'На ваш вкус',
        image: '/images/menu/rolls.jpg',
        alt: 'Ассортимент роллов на подносе',
    },
    {
        id: 'krevetki',
        name: 'Креветки в темпуре',
        category: 'На ваш вкус',
        image: '/images/menu/krevetki.jpg',
        alt: 'Креветки в темпуре',
    },
]
