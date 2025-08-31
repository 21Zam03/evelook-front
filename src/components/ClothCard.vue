<template>
    <div class="flex gap-4 justify-center min-h-full w-full py-5">
        <div class="relative rounded-3xl text-white w-10/12 flex items-center">
            <div class="absolute top-0 flex items-center w-full justify-between p-3">
                <div class="flex items-center gap-2">
                    <div class="rounded-full">
                        <img src="/images/h&m.png" class="rounded-full w-12"/>
                    </div>
                    <div>
                        <p>H&M</p>
                    </div>
                </div>
                <div>
                    <button><iconify-icon icon="mdi:dots-horizontal" style="color: white; font-size: 30px;"></iconify-icon></button>
                </div>
            </div>
            <div class="bg bg-neutral-950 flex w-full h-2/3">
                <Swiper :modules="modules" :pagination="{ clickable: true }">
                    <SwiperSlide v-for="(src, i) in imageList" :key="i">
                        <img :src="src" class="w-full h-full object-contain"/>
                    </SwiperSlide>
                </Swiper>
            </div>
            <div class="absolute bottom-0 flex flex-col gap-3 p-3">
                <div>
                    <p class="text-3xl text-orange-600 font-bold">S/ {{price}}</p>
                </div>
                <div class="w-full max-w-sm">
                    <p class="font-bold text-2xl truncate">{{description}}</p>
                    <p class="text-sm">#moda #jeans #gamarra #chicas</p>
                </div>
            </div>
        </div>
        <div class="flex flex-col justify-end gap-6">
            <div class="flex flex-col justify-center items-center">
                <button class="b w-12 h-12 rounded-full bg-neutral-800 flex justify-center items-center">
                    <HeartIcon class="w-8 h-8 text-white"/>
                </button>
                <div>
                    <p>2900</p>
                </div>    
            </div>
            <div class="flex flex-col justify-center items-center">
                <button class="b w-12 h-12 rounded-full bg-neutral-800 flex justify-center items-center">
                    <ChatBubbleOvalLeftIcon class="w-8 h-8 text-white"/>
                </button>
                <div>
                    <p>900</p>
                </div>
            </div>
            <div class="flex flex-col justify-center items-center">
                <button class="b w-12 h-12 rounded-full bg-neutral-800 flex justify-center items-center">
                    <iconify-icon icon="mdi:share" style="color: white; font-size: 32px;"></iconify-icon>
                </button>
                <div>
                    <p>150</p>
                </div>
            </div>
            <div class="flex flex-col justify-center items-center">
                <div class="b w-12 h-12 rounded-full bg-neutral-800 flex justify-center items-center">
                    <img src="/images/h&m.png" class="rounded-full w-12"/>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { HeartIcon } from '@heroicons/vue/16/solid';
import {ChatBubbleOvalLeftIcon} from '@heroicons/vue/16/solid';

import { Swiper, SwiperSlide } from 'swiper/vue';
import { Pagination } from 'swiper/modules';

export default {
    name: "ClothCard",
    components: {HeartIcon, ChatBubbleOvalLeftIcon, Swiper, SwiperSlide},
    props: {
        imageList: Array,
        price: Number,
        description: String,
    },
    data() {
        return {
            images: [
                '/images/cloth/cloth-test-1.webp',
                '/images/cloth/cloth-test-2.webp',
                '/images/cloth/cloth-test-3.webp',
                '/images/cloth/cloth-test-4.webp',
                '/images/cloth/cloth-test-5.webp',
                '/images/cloth/cloth-test-6.webp',
            ],
        }
    },
    setup() {
        return {
            modules: [Pagination]
        }
    }
}
</script>

<style>
    .swiper-pagination-bullet {
  background-color: #d1d5db; /* gris */
  opacity: 1; /* para que el color se vea sólido */
}

.swiper-pagination-bullet-active {
  background-color: #e27d17; /* azul Tailwind 500 */
}
</style>