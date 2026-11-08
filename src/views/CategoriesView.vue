<script setup>
import { computed, reactive, ref, watch } from 'vue'

const categories = ref([
  { id: 1, name: 'Groceries', description: 'Food and household supplies', status: 'Active' },
  { id: 2, name: 'Transportation', description: 'Fuel, public transport and travel', status: 'Active' },
  { id: 3, name: 'Entertainment', description: 'Movies, games and subscriptions', status: 'Active' },
  { id: 4, name: 'Utilities', description: 'Water, electricity and internet', status: 'Inactive' },
])

const form = reactive({
  name: '',
  description: '',
  status: 'Active',
})

const editingId = ref(null)
const searchQuery = ref('')
const formError = ref('')
const currentPage = ref(1)
const pageSize = ref(5)

const filteredCategories = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  if (!query) return categories.value

  return categories.value.filter((category) =>
    `${category.name} ${category.description} ${category.status}`
      .toLowerCase()
      .includes(query),
  )
})

const totalPages = computed(() =>
  Math.max(1, Math.ceil(filteredCategories.value.length / pageSize.value)),
)

const paginatedCategories = computed(() => {
  const startIndex = (currentPage.value - 1) * pageSize.value
  return filteredCategories.value.slice(startIndex, startIndex + pageSize.value)
})

function goToPage(page) {
  currentPage.value = Math.min(Math.max(page, 1), totalPages.value)
}

watch(searchQuery, () => {
  currentPage.value = 1
})

watch(pageSize, () => {
  currentPage.value = 1
})

watch(totalPages, (pageCount) => {
  if (currentPage.value > pageCount) currentPage.value = pageCount
})

function resetForm() {
  editingId.value = null
  form.name = ''
  form.description = ''
  form.status = 'Active'
  formError.value = ''
}

function saveCategory() {
  if (!form.name.trim()) {
    formError.value = 'Category name is required.'
    return
  }

  if (editingId.value) {
    const category = categories.value.find((item) => item.id === editingId.value)
    if (category) {
      Object.assign(category, {
        name: form.name.trim(),
        description: form.description.trim(),
        status: form.status,
      })
    }
  } else {
    const nextId = categories.value.length
      ? Math.max(...categories.value.map((category) => category.id)) + 1
      : 1

    categories.value.push({
      id: nextId,
      name: form.name.trim(),
      description: form.description.trim(),
      status: form.status,
    })
  }

  resetForm()
}

function editCategory(category) {
  editingId.value = category.id
  form.name = category.name
  form.description = category.description
  form.status = category.status
  formError.value = ''
}

function deleteCategory(category) {
  categories.value = categories.value.filter((item) => item.id !== category.id)
  if (editingId.value === category.id) resetForm()
}
</script>

<template>
  <div class="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
    <div class="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 class="text-2xl font-semibold text-slate-800">Categories</h1>
        <p class="mt-1 text-sm text-slate-500">Create, update and manage category records.</p>
      </div>

      <form
        class="grid gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-12"
        @submit.prevent="saveCategory"
      >
        <div class="md:col-span-3">
          <label for="category-name" class="mb-1.5 block text-sm font-medium text-slate-700">
            Category name
          </label>
          <input
            id="category-name"
            v-model="form.name"
            type="text"
            placeholder="e.g. Housing"
            class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
          />
          <p v-if="formError" class="mt-1.5 text-xs text-red-600">{{ formError }}</p>
        </div>

        <div class="md:col-span-5">
          <label for="category-description" class="mb-1.5 block text-sm font-medium text-slate-700">
            Description
          </label>
          <input
            id="category-description"
            v-model="form.description"
            type="text"
            placeholder="Add a short description"
            class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
          />
        </div>

        <div class="md:col-span-2">
          <label for="category-status" class="mb-1.5 block text-sm font-medium text-slate-700">
            Status
          </label>
          <select
            id="category-status"
            v-model="form.status"
            class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
          >
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>

        <div class="flex items-end gap-2 md:col-span-2">
          <button
            type="submit"
            class="flex-1 rounded-lg bg-cyan-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-cyan-700"
          >
            {{ editingId ? 'Update' : 'Add' }}
          </button>
          <button
            v-if="editingId"
            type="button"
            class="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
            @click="resetForm"
          >
            Cancel
          </button>
        </div>
      </form>

      <section class="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div class="flex flex-col gap-3 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 class="font-medium text-slate-800">Category list</h2>
          <div class="relative">
            <input
              v-model="searchQuery"
              type="search"
              placeholder="Search categories"
              class="w-full rounded-lg border border-slate-300 py-2 pl-3 pr-9 text-sm outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 sm:w-64"
            />
            <svg class="absolute right-3 top-2.5 h-4 w-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m21 21-4.35-4.35m1.35-5.15a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Z" />
            </svg>
          </div>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm">
            <thead class="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th class="px-5 py-3 font-medium">No.</th>
                <th class="px-5 py-3 font-medium">Name</th>
                <th class="px-5 py-3 font-medium">Description</th>
                <th class="px-5 py-3 font-medium">Status</th>
                <th class="px-5 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr
                v-for="(category, index) in paginatedCategories"
                :key="category.id"
                class="text-slate-600"
              >
                <td class="px-5 py-4 text-slate-500">
                  {{ (currentPage - 1) * pageSize + index + 1 }}
                </td>
                <td class="px-5 py-4 font-medium text-slate-800">{{ category.name }}</td>
                <td class="px-5 py-4">{{ category.description || 'No description' }}</td>
                <td class="px-5 py-4">
                  <span
                    :class="[
                      'rounded-full px-2.5 py-1 text-xs font-medium',
                      category.status === 'Active'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-slate-100 text-slate-600',
                    ]"
                  >
                    {{ category.status }}
                  </span>
                </td>
                <td class="px-5 py-4">
                  <div class="flex justify-end gap-2">
                    <button
                      type="button"
                      class="inline-flex items-center gap-1.5 rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                      @click="editCategory(category)"
                    >
                      <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m16.862 4.487 1.651-1.651a1.875 1.875 0 0 1 2.651 2.651l-9.38 9.38a4 4 0 0 1-1.712.962l-3.31.946.946-3.31a4 4 0 0 1 .962-1.712l8.192-8.192M19.5 12.75V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2h6.25" />
                      </svg>
                      Edit
                    </button>
                    <button
                      type="button"
                      class="inline-flex items-center gap-1.5 rounded-md border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
                      @click="deleteCategory(category)"
                    >
                      <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 6h18M8 6V4h8v2m-9 0 1 14h8l1-14M10 10v6m4-6v6" />
                      </svg>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
              <tr v-if="!filteredCategories.length">
                <td colspan="5" class="px-5 py-10 text-center text-slate-400">
                  No categories found.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="flex flex-col gap-3 border-t border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div class="flex items-center gap-2 text-sm text-slate-500">
            <span>Rows per page:</span>
            <select
              v-model.number="pageSize"
              class="rounded-md border border-slate-300 px-2 py-1 text-slate-700 outline-none focus:border-cyan-500"
            >
              <option :value="5">5</option>
              <option :value="10">10</option>
              <option :value="20">20</option>
            </select>
          </div>

          <div class="flex items-center justify-between gap-3 sm:justify-end">
            <span class="text-sm text-slate-500">
              {{ filteredCategories.length
                ? `${(currentPage - 1) * pageSize + 1}-${Math.min(currentPage * pageSize, filteredCategories.length)} of ${filteredCategories.length}`
                : '0 of 0' }}
            </span>
            <div class="flex gap-1">
              <button
                type="button"
                :disabled="currentPage === 1"
                class="rounded-md border border-slate-300 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                @click="goToPage(currentPage - 1)"
              >
                Previous
              </button>
              <button
                type="button"
                :disabled="currentPage === totalPages"
                class="rounded-md border border-slate-300 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                @click="goToPage(currentPage + 1)"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>
