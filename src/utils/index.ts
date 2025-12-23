/**
 * 等待页面所有图片加载完成。
 * 如果有图片加载失败，会抛出错误。
 */
export async function waitForAllImagesToLoad(): Promise<void> {
  const images = Array.from(document.images)

  await Promise.all(
    images.map(
      (image) =>
        new Promise<void>((resolve, reject) => {
          if (image.complete && image.naturalHeight !== 0) {
            resolve() // 已经加载完成且有效
          } else {
            image.addEventListener('load', () => resolve(), { once: true })
            image.addEventListener('error', () => reject(new Error('图片加载失败')), {
              once: true,
            })
          }
        }),
    ),
  )
}
