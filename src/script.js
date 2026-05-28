const todoList = document.querySelector(".todo-list");
const countBadge = document.querySelector(".count-badge");
const tombolTambahTugas = document.querySelector("#tambahTugas");
const tombolBatal = document.querySelector("#batalTugas");
const judulTugasInput = document.querySelector("#judul-tugas");
const kategoriTugasSelect = document.querySelector("#kategori");
const prioritasRadio = document.querySelectorAll('input[name="prioritas"]');
const tagCheckboxes = document.querySelectorAll(
  'input[type="checkbox"][name="tag"]',
);
const mendesak = document.querySelector("#switch-mendesak");
const notifikasi = document.querySelector("#switch-notifikasi");
const tenggat = document.querySelector("#tenggat");
const alertCard = document.querySelector(".card-alert");
let editingTaskId = null;
let deletingTaskId = null;
let todoData = [];

function getDataForm() {
  const judulTugas = judulTugasInput.value;
  const kategoriTugas = kategoriTugasSelect.value;
  const prioritasTugas = document.querySelector(
    'input[name="prioritas"]:checked',
  )?.value;
  const tagTugas = Array.from(tagCheckboxes)
    .filter((checkbox) => checkbox.checked)
    .map((checkbox) => checkbox.value);
  const mendesakTugas = mendesak.checked;
  const notifikasiTugas = notifikasi.checked;
  const tenggatTugas = tenggat.value;

  return {
    judulTugas,
    kategoriTugas,
    prioritasTugas,
    tagTugas,
    mendesakTugas,
    notifikasiTugas,
    tenggatTugas,
    id: editingTaskId || crypto.randomUUID(),
  };
}

function validateTaskForm(dataForm) {
  const {
    judulTugas,
    kategoriTugas,
    tenggatTugas,
    prioritasTugas,
    tagTugas,
    mendesakTugas,
    notifikasiTugas,
  } = dataForm;

  if (
    !judulTugas ||
    !kategoriTugas ||
    !tenggatTugas ||
    !prioritasTugas ||
    tagTugas.length === 0
  ) {
    alert("Please fill in all required fields.");
    return false;
  }
  if (!mendesakTugas && !notifikasiTugas) {
    alert("Please select at least one notification option.");
    return false;
  }

  return true;
}

function resetForm() {
  judulTugasInput.value = "";
  kategoriTugasSelect.value = "";
  prioritasRadio.forEach((radio) => (radio.checked = false));
  tagCheckboxes.forEach((checkbox) => (checkbox.checked = false));
  mendesak.checked = false;
  notifikasi.checked = false;
  tenggat.value = "";
  editingTaskId = null;
}

function updateCountBadge() {
  countBadge.textContent = todoData.length;
}

function renderDaftarKosong() {
  const daftarKosong =
    '<div class="daftar-kosong mt-6 flex cursor-default flex-col items-center text-zinc-500"><i data-lucide="notepad-text" class= "mb-3 h-6 w-6"></i>  Belum ada tugas. Tambahkan tugas pertamamu!</div>';
  todoList.innerHTML = daftarKosong;
  updateCountBadge();
}

function renderTodos() {
  if (todoData.length) {
    todoList.innerHTML = "";
    todoData.forEach((task) => {
      renderTodo(task);
    });
    updateCountBadge();
  } else {
    renderDaftarKosong();
    updateCountBadge();
  }
}

function createTagHtml(tagTugas) {
  return tagTugas
    .map(
      (tag) =>
        `<span class="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">${tag}</span>`,
    )
    .join("");
}

function prioritasColor(prioritas) {
  const prioritasColor = {
    rendah: "bg-green-100 text-green-800",
    sedang: "bg-yellow-100 text-yellow-800",
    tinggi: "bg-red-100 text-red-800",
  };
  return prioritasColor[prioritas] || "bg-gray-100 text-gray-800";
}

function createOpsiHtml(mendesak, notifikasi) {
  return `${
    mendesak
      ? '<span class="rounded-full bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-800">Mendesak</span>'
      : ""
  }${
    notifikasi
      ? '<span class="rounded-full bg-yellow-100 px-3 py-1 text-sm font-medium text-yellow-800">Notifikasi</span>'
      : ""
  }`;
}

function createTaskCard(task) {
  const {
    judulTugas,
    kategoriTugas,
    prioritasTugas,
    tagTugas,
    mendesakTugas,
    notifikasiTugas,
    tenggatTugas,
    id,
  } = task;
  const tagTugasHtml = createTagHtml(tagTugas);

  const opsiHtml = createOpsiHtml(mendesakTugas, notifikasiTugas);

  return `<div class="task-card mb-2 rounded-xl bg-white p-4 shadow-sm" data-id="${id}"><div class="flex items-center justify-between"><div><p class="judul-tugas font-semibold text-zinc-900">${judulTugas}</p><p class="text-sm text-zinc-500">Tenggat ${tenggatTugas}</p></div><span class="rounded-full bg-sky-100 px-3 py-1 text-sm font-medium text-sky-800">${tenggatTugas}</span></div><div class="mt-3 flex flex-wrap gap-2"><span class="rounded-full bg-violet-100 px-3 py-1 text-sm font-medium text-violet-800">${kategoriTugas}</span><span class="rounded-full  px-3 py-1 text-sm font-medium ${prioritasColor(prioritasTugas)}">Prioritas ${prioritasTugas}</span>${tagTugasHtml}${opsiHtml}</div><div class="mt-3 flex gap-2"><button class="edit-tugas cursor-pointer rounded-full bg-zinc-900 px-3 py-1 text-sm font-medium text-white hover:bg-zinc-800">Edit</button><button class="hapus-tugas cursor-pointer rounded-full bg-red-100 px-3 py-1 text-sm font-medium text-red-800 hover:bg-red-200">Hapus</button></div></div>`;
}

function renderTodo(dataForm) {
  todoList.insertAdjacentHTML("beforeend", createTaskCard(dataForm));
  tombolBatal.classList.add("hidden");
}

function showDeleteAlert(taskTitle) {
  const alertTitle = alertCard.querySelector(".hapus-judul-tugas");
  alertTitle.textContent = taskTitle;
  alertCard.classList.replace("hidden", "flex");
}

function hideDeleteAlert() {
  alertCard.classList.replace("flex", "hidden");
}

function deleteTask() {
  if (deletingTaskId !== null) {
    todoData = todoData.filter((task) => task.id !== deletingTaskId);
    renderTodos();
    hideDeleteAlert();
    deletingTaskId = null;
  }
}

function fillForm(taskCard) {
  editingTaskId = taskCard.id;
  tombolTambahTugas.textContent = "Simpan";
  tombolBatal.classList.remove("hidden");
  const radio = document.querySelector(
    `input[name="prioritas"][value="${taskCard.prioritasTugas}"]`,
  );
  judulTugasInput.value = taskCard.judulTugas;
  kategoriTugasSelect.value = taskCard.kategoriTugas;
  radio.checked = true;
  tagCheckboxes.forEach((checkbox) => {
    checkbox.checked = taskCard.tagTugas.includes(checkbox.value);
  });
  mendesak.checked = taskCard.mendesakTugas;
  notifikasi.checked = taskCard.notifikasiTugas;
  tenggat.value = taskCard.tenggatTugas;
}

tombolTambahTugas.addEventListener("click", (event) => {
  event.preventDefault();
  const dataForm = getDataForm();

  if (!validateTaskForm(dataForm)) {
    return;
  }
  if (editingTaskId !== null) {
    const index = todoData.findIndex((task) => task.id === editingTaskId);
    if (index > -1) {
      todoData[index] = { ...dataForm, id: editingTaskId };
    }
  } else {
    todoData.push(dataForm);
  }

  renderTodos();
  resetForm();
  tombolTambahTugas.textContent = "+ Tambah Tugas";
});

todoList.addEventListener("click", (event) => {
  if (event.target.classList.contains("hapus-tugas")) {
    const selectedId = event.target
      .closest(".task-card")
      .getAttribute("data-id");
    const taskCard = todoData.find((task) => task.id === selectedId);
    const taskTitle = taskCard.judulTugas;
    deletingTaskId = selectedId;
    showDeleteAlert(taskTitle);
  }
  if (event.target.classList.contains("edit-tugas")) {
    const selectedId = event.target
      .closest(".task-card")
      .getAttribute("data-id");
    const taskCard = todoData.find((task) => task.id === selectedId);
    fillForm(taskCard);
  }
});

document.querySelector("main").addEventListener("click", (e) => {
  if (e.target.classList.contains("tombol-batal")) {
    hideDeleteAlert();
  }
  if (e.target.classList.contains("tombol-hapus")) {
    deleteTask();
  }
});

tombolBatal.addEventListener("click", (e) => {
  e.preventDefault();
  resetForm();
  tombolTambahTugas.textContent = "+ Tambah Tugas";
  tombolBatal.classList.add("hidden");
});
