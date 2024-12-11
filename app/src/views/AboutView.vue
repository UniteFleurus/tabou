<script setup lang="ts">
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';

const { products } = defineProps({
  products: {
    type: Array,
    default: [
  {"code": "AZEAZE", "name": "Yolo Product", "catergory": "Cher", "quantity": 43}
]
  }
});


</script>


<template>
  <div class="about">
    <h1>This is an about page </h1>
<DataTable :value="products" tableStyle="min-width: 50rem">
    <Column field="code" header="Code"></Column>
    <Column field="name" header="Name"></Column>
    <Column field="category" header="Category"></Column>
    <Column field="quantity" header="Quantity"></Column>
</DataTable>
  </div>
</template>

<style>
@media (min-width: 1024px) {
  .about {
    min-height: 100vh;
    display: flex;
    align-items: center;
  }
}
</style>
