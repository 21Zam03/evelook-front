<template>
    <div class="grid grid-cols-3 text-white h-screen">
        <div class="flex flex-col p-5">
            <div class="flex flex-col gap-10 w-1/3">
                <div>
                    <p class="text text-3xl font-bold">eve<span class="text text-orange-600">look</span></p>
                </div>
                <div class="flex flex-col">
                    <ul class="flex flex-col gap-3">
                        <li class="flex font-bold">
                            <a href="/" class="hover:bg-neutral-800 flex items-center gap-2 w-full py-2 px-2 rounded-md">
                                <HomeIcon class="w-6 h-6 text-orange-600"/>
                                <p class="text-orange-600">Para tí</p>
                            </a>
                        </li>
                        <li class="flex">
                            <a href="/" class="hover:bg-neutral-800 flex items-center gap-2 w-full py-2 px-2 rounded-md">
                                <FireIcon class="w-6 h-6"/>
                                <p>Tendencia</p>
                            </a>
                        </li>
                        <li class="flex">
                            <a href="/" class="hover:bg-neutral-800 flex items-center gap-2 w-full py-2 px-2 rounded-md">
                                <iconify-icon icon="mdi:gender-male" style="color: white; font-size: 22px;"></iconify-icon>
                                <p>Hombre</p>
                            </a>
                        </li>
                        <li class="flex">
                            <a href="/" class="hover:bg-neutral-800 flex items-center gap-2 w-full py-2 px-2 rounded-md">
                                <iconify-icon icon="mdi:gender-female" style="color: pink; font-size: 22px;"></iconify-icon>
                                <p>Mujer</p>
                            </a>
                        </li>
                    </ul>
                </div>
                <div>
                    <button class="bg bg-orange-600 py-2 px-6 rounded-2xl">
                        <p class="font-bold">Regístrate</p>
                    </button>
                </div>
                <div class="text text-gray-500 text-sm">
                    <p>Company program terms & policies</p>
                    <p>@evelook 2025</p>
                </div>
            </div>
        </div>
        <div class="flex flex-col px-5 overflow-y-auto scrollbar-hide snap-y snap-mandatory">
            <v-infinite-scroll :items="cloths" @load="fetchRecommendations" :has-more="hasMore" 
                class="overflow-y-auto scrollbar-hide snap-y snap-mandatory"
            >
                <ClothCard 
                    v-for="c in cloths" 
                    :key="c.id" class="snap-start" 
                    :imageList="c.cloth.images" 
                    :price="c.cloth.price"
                    :description="c.cloth.description"
                />
                <template #loading>
                    <!-- Deja vacío o personalízalo si quieres -->
                </template>
            </v-infinite-scroll>
        </div>
        <div class="flex flex-col p-5 text-sm items-end">
            <div class="bg-neutral-800 flex justify-between p-2 rounded-full items-center w-2/3">
                <div>
                    <button class="hover:bg-neutral-600 rounded-full px-1 py-2">Obtener aplicación</button>
                </div>
                <div>
                    <button class="bg-orange-600 px-4 py-2 rounded-full">Inicia Sesión</button>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { HomeIcon } from '@heroicons/vue/16/solid';
import { FireIcon } from '@heroicons/vue/24/outline';

import ClothCard from '../components/ClothCard.vue';
import ClothRecommendationService from '../services/AlgorithmService';

export default {
    name: "Home",
    components: {HomeIcon, FireIcon, ClothCard},
    data() {
        return {
            cloths: [],
            userId: 1,
            page: 0,
            size: 10,
            isLoading: false,
            hasMore: true,
        }
    },
    mounted() {
        this.fetchRecommendations();
    },
    methods: {
        async fetchRecommendations({done}) {
            if (this.isLoading || !this.hasMore) {
                done(); 
                return;
            }
            this.isLoading = true;
            try {
                const response = await ClothRecommendationService.getRecommendations(
                this.userId,
                this.page,
                this.size
                )
                const newItems = response.content;
                this.cloths.push(...newItems);

                if (newItems.length < this.size) {
                this.hasMore = false;
                }

                this.page += 1;
                done(); // indica que ya se cargaron los datos
            } catch (error) {
                console.error('Error al obtener recomendaciones:', error)
            } finally {
                this.isLoading = false;
            }
        }  
    }
}
</script>
<style>
    /* Ocultar scrollbar en navegadores Webkit (Chrome, Safari) */
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}

/* Ocultar scrollbar en Firefox */
.scrollbar-hide {
  scrollbar-width: none;
  -ms-overflow-style: none;
}
</style>