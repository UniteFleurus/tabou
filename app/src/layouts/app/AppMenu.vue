<script setup>
import { ref } from 'vue';

import AppMenuItem from './AppMenuItem.vue';

const model = ref([
    {
        label: 'Home',
        items: [{ label: 'Dashboard', icon: 'pi pi-fw pi-home', to: {'name': 'dashboard'} }]
    },
    {
        label: 'Website',
        items: [
            { label: 'Pages', icon: 'pi pi-fw pi-file', to: {'name': 'website-page-list'} },
            { label: 'Menus', icon: 'pi pi-fw pi-sitemap', to: {'name': 'website-menu-list'} },
           // { label: 'Widget', icon: 'pi pi-fw pi-palette', to: {'name': 'website-widget-list'} },
        ]
    },
    {
        label: 'Settings',
        items: [
            {
                label: 'Configuration',
                icon: 'pi pi-fw pi-cog',
                to: {'name': 'settings-page'}
            },
            {
                label: 'Users',
                icon: 'pi pi-fw pi-users',
                to: {'name': 'user-list'}
            },
        ]
    },
    // {
    //     label: 'Get Started',
    //     items: [
    //         {
    //             label: 'Documentation',
    //             icon: 'pi pi-fw pi-book',
    //             to: '/documentation'
    //         },
    //         {
    //             label: 'View Source',
    //             icon: 'pi pi-fw pi-github',
    //             url: 'https://github.com/primefaces/sakai-vue',
    //             target: '_blank'
    //         }
    //     ]
    // }
]);
</script>

<template>
    <ul class="layout-menu">
        <template v-for="(item, i) in model" :key="item">
            <app-menu-item v-if="!item.separator" :item="item" :index="i"></app-menu-item>
            <li v-if="item.separator" class="menu-separator"></li>
        </template>
    </ul>
</template>

<style lang="scss" scoped></style>
