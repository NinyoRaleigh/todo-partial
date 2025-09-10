<script setup>
import Button from '../components/Button.vue';
import {ref} from 'vue';

const current = ref('0');
const previous = ref(null);
const operation = ref(null);
const overwrite = ref(false);

function clearAll() {
    current.value = '0';
    previous.value = null;
    operation.value = null;
    overwrite.value = false;
} 

function appendNumber(number) {
    if (overwrite.value) {
        current.value = number;
        overwrite.value = false;
        return;
    }
    if (current.value === '0' && current.value !== '.') {
    current.value = number;
    }else{
        if (number === '.' && current.value.includes('.')) return;
        current.value += number;
    }
}

</script>


<template>
    <!-- <div>
        <span class="countdown font-mono text-6xl">
  <span style="--value:59;" aria-live="polite" aria-label="59">0</span>
</span>
    </div>
<div class="tooltip">
  <div class="tooltip-content">
    <div class="animate-bounce text-orange-400 -rotate-10 text-2xl font-black">Wow!</div>
  </div>
  <button class="btn">Hover me</button>
</div>
    <figure class="diff aspect-16/9" tabindex="0">
  <div class="diff-item-1" role="img" tabindex="0">
    <img alt="daisy" src="https://img.daisyui.com/images/stock/photo-1560717789-0ac7c58ac90a.webp" />
  </div>
  <div class="diff-item-2" role="img">
    <img
      alt="daisy"
      src="https://img.daisyui.com/images/stock/photo-1560717789-0ac7c58ac90a-blur.webp" />
  </div>
  <div class="diff-resizer"></div>
</figure> -->

    <div class="bg-black absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-100 h-120 rounded-lg p-4 space-y-5 ">
        <div >
            <input class="p-2 border h-20 w-full text-right text-3xl rounded-lg" type="text" value="0" disabled />
            
        </div>
        <div class="grid grid-cols-4 px-5 text-center align-middle gap-3 text-white">
            <Button>AC</Button>
            <Button>+/-</Button>
            <Button>%</Button>
            <Button>/</Button>
            <Button>7</Button>
            <Button>8</Button>
            <Button>9</Button>
            <Button>*</Button>
            <Button>4</Button>
            <Button>5</Button>
            <Button>6</Button>
            <Button>-</Button>
            <Button>1</Button>
            <Button>2</Button>
            <Button>3</Button>
            <Button>+</Button>
            <Button>C</Button>
            <Button>0</Button>
            <Button>.</Button>
            <Button>=</Button>
        </div>


        
    </div>

    <!-- <div class="mockup-phone border-primary">
  <div class="mockup-phone-camera"></div>
  <div class="mockup-phone-display">
    <img alt="wallpaper" src="https://img.daisyui.com/images/stock/453966.webp"/>
  </div>
</div> -->
</template>