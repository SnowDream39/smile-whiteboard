<template>
  <div class="">
    <div id="out-screen-canvas-container"></div>
  </div>
</template>

<script setup lang="ts">
import { waitForAllImagesToLoad } from '@/utils';

async function loadImages() {
  const simpleNames = [
    'tap', 'tap_each', 'tap_break', 'tap_ex',
    'hold', 'hold_break', 'hold_each', 'hold_ex',
    'star', 'star_double', 'star_break', 'star_break_double', 'star_each', 'star_each_double', 'star_ex', 'star_ex_double',
    'slide', 'slide_each', 'slide_break',
    'touch', 'touch_each', 'touch_point', 'touch_point_each',
    'touchhold_0', 'touchhold_1', 'touchhold_2', 'touchhold_3',
  ]
  const wifiNames = ['wifi', 'wifi_break', 'wifi_each']
  const osc = document.getElementById('out-screen-canvas-container') as HTMLDivElement;

  const imageNames = [...simpleNames]
  for (const wifiName of wifiNames) {
    for (let i = 0; i <= 10; i++) {
      imageNames.push(`${wifiName}_${i}`)
    }
  }

  for (const imageName of imageNames) {
    const image = new Image();
    image.src = `/Skin/${imageName}.png`;
    image.alt = imageName;
    image.dataset.imageName = imageName;
    await new Promise(resolve => image.onload = resolve);
    osc.appendChild(image);
  }
  await waitForAllImagesToLoad();
}

defineExpose({ loadImages })

</script>