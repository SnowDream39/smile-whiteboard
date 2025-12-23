interface StretchConfig {
  originalBody?: number
  drawBody?: number
}

export class Sprite {
  image: HTMLImageElement | HTMLCanvasElement

  constructor(image: HTMLImageElement | HTMLCanvasElement)
  constructor(imgName: string)
  constructor(arg: HTMLImageElement | HTMLCanvasElement | string) {
    if (typeof arg === 'string') {
      const element = document.querySelector(`img[data-image-name=${arg}]`)
      if (element instanceof HTMLImageElement || element instanceof HTMLCanvasElement) {
        this.image = element
      } else {
        console.error(arg)
        throw new Error(`Element with given ID ${arg}' is not an image or canvas.`)
      }
    } else {
      this.image = arg
    }
  }

  draw(ctx: CanvasRenderingContext2D, x: number, y: number, rotation = 0, scale = 1) {
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(rotation)
    ctx.scale(scale, scale)
    ctx.drawImage(this.image, 0, 0)
    ctx.restore()
  }

  /**
   * 以极坐标绘制。平移、旋转、缩放。
   */
  centeredDraw(ctx: CanvasRenderingContext2D, r: number = 0, rotation = 0, scale = 1) {
    ctx.save()
    ctx.translate(r, 0)
    ctx.rotate(rotation)
    ctx.scale(scale, scale)
    ctx.drawImage(this.image, Math.floor(-this.image.width / 2), Math.floor(-this.image.height / 2))
    ctx.restore()
  }

  /**
   * 在x轴方向居中绘制和拉伸。图形绘制在x轴正半轴上。
   * 同样是以极坐标绘制
   */
  bodyStretchDraw({
    ctx,
    r,
    rotation = 0,
    scale = 1,
    config = { originalBody: 60, drawBody: 60 },
  }: {
    ctx: CanvasRenderingContext2D
    r: number
    rotation?: number
    scale?: number
    config?: StretchConfig
  }) {
    const original = this.image.height
    const { originalBody = 96, drawBody = 96 } = config
    const originalHead = Math.floor((original - originalBody) / 2)

    ctx.save()
    ctx.rotate(rotation)
    ctx.translate(r, 0)

    ctx.rotate(-Math.PI / 2)
    ctx.translate(-this.image.width / 2, 0)
    ctx.scale(scale, scale)
    ctx.drawImage(this.image, 0, 0, 122, originalHead, 0, 0, 122, originalHead) // 尾
    ctx.drawImage(this.image, 0, originalHead, 122, originalBody, 0, originalHead, 122, drawBody) // 身体
    ctx.drawImage(
      this.image,
      0,
      200 - originalHead,
      122,
      originalHead,
      0,
      originalHead + drawBody,
      122,
      originalHead,
    ) // 头
    ctx.restore()
  }
}
