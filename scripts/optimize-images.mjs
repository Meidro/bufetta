import sharp from 'sharp'
import {mkdir, stat} from 'node:fs/promises'
import path from 'node:path'

const root = process.cwd()
const imagesDir = path.join(root, 'public', 'images')

const dishes = ['syrniki', 'cheesecake', 'pancakes', 'vareniki', 'rolls', 'krevetki']

async function exists(file) {
    try {
        await stat(file)
        return true
    } catch (error) {
        if (error.code === 'ENOENT') return false
        throw error
    }
}

async function convert(source, destination, width, quality) {
    await mkdir(path.dirname(destination), {recursive: true})

    await sharp(source)
        .rotate()
        .resize({
            width,
            withoutEnlargement: true,
        })
        .webp({
            quality,
            effort: 5,
        })
        .toFile(destination)

    const original = await stat(source)
    const result = await stat(destination)

    console.log(
        `${path.relative(root, destination)}: ` +
            `${Math.round(original.size / 1024)} КБ → ` +
            `${Math.round(result.size / 1024)} КБ`,
    )
}

async function main() {
    // Проверяем все обязательные исходники до начала обработки.
    for (const name of dishes) {
        const source = path.join(imagesDir, 'menu', `${name}.jpg`)

        if (!(await exists(source))) {
            throw new Error(`Не найден исходник: ${source}`)
        }
    }

    for (const name of dishes) {
        const source = path.join(imagesDir, 'menu', `${name}.jpg`)

        // Небольшая фотография для карточки.
        await convert(source, path.join(imagesDir, 'menu', `${name}-thumb.webp`), 720, 76)

        // Крупная фотография для окна просмотра.
        await convert(source, path.join(imagesDir, 'menu', `${name}.webp`), 1400, 82)
    }

    const additionalImages = [
        {name: 'hero', width: 1400, quality: 80},
        {name: 'storefront-concept', width: 1600, quality: 80},
    ]

    for (const image of additionalImages) {
        const source = path.join(imagesDir, `${image.name}.jpg`)

        if (!(await exists(source))) {
            console.log(`Пропущен ${image.name}.jpg: файл отсутствует`)
            continue
        }

        await convert(source, path.join(imagesDir, `${image.name}.webp`), image.width, image.quality)
    }
}

main().catch(error => {
    console.error('Ошибка обработки:', error.message)
    process.exitCode = 1
})
