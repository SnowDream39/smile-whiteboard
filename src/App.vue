<template>
  <header class="text-center">
    <h1 class="text-3xl font-bold my-4">笑脸墙</h1>
  </header>
  <main class="w-full max-w-[1200px]">
    <div ref="pixiContainer" class="w-[800px] aspect-ratio-2/1 bg-yellow rounded-xl flex justify-center items-center">
    </div>
  </main>
</template>

<script setup lang="ts">
import * as PIXI from 'pixi.js'
import { onMounted, ref, onUnmounted } from 'vue'



const pixiContainer = ref<HTMLElement | null>(null)
let app: PIXI.Application


onMounted(async () => {
  // 创建 Pixi 应用
  app = new PIXI.Application()
  await app.init({
    width: 800,
    height: 400,
    backgroundAlpha: 0,
    antialias: false,

  })
  // 将 canvas 添加进 DOM
  pixiContainer.value?.appendChild(app.canvas)

  const container = new PIXI.Container()
  app.stage.addChild(container)

  for (let i = 1; i <= 10; i++) {
    let extendName = ''
    if (i <= 5) {
      extendName = 'png'
    } else {
      extendName = 'jpg'
    }
    const texture = await PIXI.Assets.load(`/faces/${i}.${extendName}`);
    texture.source.scaleMode = 'nearest'
    let sprite = PIXI.Sprite.from(texture);
    sprite.x = (i - 1) % 5 * 150 + 100
    sprite.y = Math.floor((i - 1) / 5) * 200 + 100
    sprite.width = 100
    sprite.height = 100
    sprite.anchor.set(0.5, 0.5)


    container.addChild(sprite)
  }

  let elapsed = 0.0;
  app.ticker.add((ticker) => {
    container.children.forEach((child) => {
      elapsed += ticker.deltaTime;
      child.rotation = Math.sin(elapsed / 100) * 0.2;
    })
  })


})

onUnmounted(() => {
  app.destroy(true)
})
</script>

<style>
main {
  display: flex;
  justify-content: center;
  align-items: center;
}

canvas {
  width: 100%;
  height: 100%;
}
</style>
