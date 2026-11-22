<script setup>
import { computed, reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { products } from '../stores/products'

const route = useRoute()
const router = useRouter()
const formError = ref('')
const form = reactive({
  name: '',
  description: '',
  price: 0,
  category: '',
  quantity: 0,
  status: 'Active',
})

const editingId = computed(() => route.params.id)
const existingProduct = computed(() =>
  editingId.value
    ? products.value.find((product) => String(product.id) === String(editingId.value))
    : null,
)
const isEditing = computed(() => Boolean(editingId.value))

function resetForm(product = null) {
  form.name = product?.name ?? ''
  form.description = product?.description ?? ''
  form.price = product?.price ?? 0
  form.category = product?.category ?? ''
  form.quantity = product?.quantity ?? 0
  form.status = product?.status ?? 'Active'
  formError.value = ''
}

watch(
  () => route.params.id,
  () => resetForm(existingProduct.value),
  { immediate: true },
)

function saveProduct() {
  if (isEditing.value && !existingProduct.value) {
    formError.value = 'This product could not be found.'
    return
  }

  if (!form.name.trim()) {
    formError.value = 'Product name is required.'
    return
  }

  if (!form.category.trim()) {
    formError.value = 'Product category is required.'
    return
  }

  if (!Number.isFinite(form.price) || form.price < 0) {
    formError.value = 'Enter a valid price of 0 or more.'
    return
  }

  if (!Number.isInteger(form.quantity) || form.quantity < 0) {
    formError.value = 'Enter a whole quantity of 0 or more.'
    return
  }

  const productData = {
    name: form.name.trim(),
    description: form.description.trim(),
    price: form.price,
    category: form.category.trim(),
    quantity: form.quantity,
    status: form.status,
  }

  if (isEditing.value) {
    Object.assign(existingProduct.value, productData)
  } else {
    const nextId = products.value.length
      ? Math.max(...products.value.map((product) => product.id)) + 1
      : 1
    products.value.push({ id: nextId, ...productData })
  }

  router.push({ name: 'products' })
}
</script>

<template>
  <div class="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
    <div class="mx-auto max-w-3xl space-y-6">
      <div>
        <button
          type="button"
          class="mb-4 text-sm font-medium text-cyan-700 hover:text-cyan-800"
          @click="router.push({ name: 'products' })"
        >
          &larr; Back to products
        </button>
        <h1 class="text-2xl font-semibold text-slate-800">
          {{ isEditing ? 'Update product' : 'Add product' }}
        </h1>
        <p class="mt-1 text-sm text-slate-500">
          {{ isEditing ? 'Update the product details below.' : 'Enter the details for the new product.' }}
        </p>
      </div>

      <div
        v-if="isEditing && !existingProduct"
        class="rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-800"
      >
        This product could not be found.
      </div>

      <form
        v-else
        class="space-y-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
        @submit.prevent="saveProduct"
      >
        <div class="grid gap-5 sm:grid-cols-2">
          <div>
            <label for="product-name" class="mb-1.5 block text-sm font-medium text-slate-700">
              Product name
            </label>
            <input
              id="product-name"
              v-model="form.name"
              type="text"
              required
              placeholder="e.g. Wireless Keyboard"
              class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
            />
          </div>

          <div>
            <label for="product-category" class="mb-1.5 block text-sm font-medium text-slate-700">
              Category
            </label>
            <input
              id="product-category"
              v-model="form.category"
              type="text"
              required
              placeholder="e.g. Electronics"
              class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
            />
          </div>

          <div>
            <label for="product-price" class="mb-1.5 block text-sm font-medium text-slate-700">
              Price
            </label>
            <div class="relative">
              <span class="absolute left-3 top-2 text-sm text-slate-500">$</span>
              <input
                id="product-price"
                v-model.number="form.price"
                type="number"
                min="0"
                step="0.01"
                required
                class="w-full rounded-lg border border-slate-300 py-2 pl-7 pr-3 text-sm outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
              />
            </div>
          </div>

          <div>
            <label for="product-quantity" class="mb-1.5 block text-sm font-medium text-slate-700">
              Quantity
            </label>
            <input
              id="product-quantity"
              v-model.number="form.quantity"
              type="number"
              min="0"
              step="1"
              required
              class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
            />
          </div>

          <div>
            <label for="product-status" class="mb-1.5 block text-sm font-medium text-slate-700">
              Status
            </label>
            <select
              id="product-status"
              v-model="form.status"
              class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
            >
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>

          <div class="sm:col-span-2">
            <label for="product-description" class="mb-1.5 block text-sm font-medium text-slate-700">
              Description
            </label>
            <textarea
              id="product-description"
              v-model="form.description"
              rows="3"
              placeholder="Add a short description"
              class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
            ></textarea>
          </div>
        </div>

        <p v-if="formError" class="text-sm text-red-600" role="alert">{{ formError }}</p>

        <div class="flex justify-end gap-3 border-t border-slate-100 pt-4">
          <button
            type="button"
            class="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
            @click="router.push({ name: 'products' })"
          >
            Cancel
          </button>
          <button
            type="submit"
            class="rounded-lg bg-cyan-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-cyan-700"
          >
            {{ isEditing ? 'Update product' : 'Save product' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>
