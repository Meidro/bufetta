import Image from 'next/image'

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

export default function StorefrontConcept() {
    return (
        <figure className='storefront-concept'>
            <div className='storefront-concept-image'>
                <Image
                    src={`${basePath}/images/storefront-concept.webp`}
                    alt='Концепция будущего фасада Буфетты: деревянное обрамление витрины, тёплая подсветка и вывеска'
                    fill
                    sizes='(max-width: 1200px) calc(100vw - 40px), 1160px'
                    className='storefront-image'
                />

                <span className='storefront-label'>Концепция будущего входа</span>
            </div>

            <figcaption className='storefront-caption'>
                <p className='storefront-caption-title'>Такой мы задумали «Буфетту»</p>

                <p>
                    На изображении — концепция оформления фасада, а не фотография текущего входа. Входная группа находится в
                    процессе строительства; итоговый вид может отличаться.
                </p>
            </figcaption>
        </figure>
    )
}
