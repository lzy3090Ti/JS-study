//这个文件只处理浏览器相关逻辑：DOM、事件、表单、fetch和localStorage
//把页面逻辑和core.js里的纯函数分开，项目变大以后更容易测试和维护

import { parseJson } from "./core.js";

const STORAGE_KEY = "js-study-todos-v1";
const form = document.querySelector("#todo-form");
const input = document.querySelector("#todo-input");
const list = document.querySelector("#todo-list");
const emptyState = document.querySelector("#todo-empty");
const status = document.querySelector("#todo-status");
const totalElement = document.querySelector("#stat-total");
const activeElement = document.querySelector("#stat-active");
const completedElement = document.querySelector("#stat-completed");
const tipButton = document.querySelector("#load-tip");
const tipText = document.querySelector("#tip-text");

let todos = loadTodos();

function createId() {
    return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
}

function loadTodos() {
    const saved = localStorage.getItem(STORAGE_KEY);
    const data = parseJson(saved, []);
    return Array.isArray(data) ? data : [];
}

function saveTodos() {
    //localStorage只能保存字符串，所以对象数组必须先转成JSON
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function announce(message) {
    status.textContent = message;
}

function updateStats() {
    const completedCount = todos.filter((todo) => todo.completed).length;
    totalElement.textContent = String(todos.length);
    activeElement.textContent = String(todos.length - completedCount);
    completedElement.textContent = String(completedCount);
    emptyState.hidden = todos.length > 0;
}

function createTodoElement(todo) {
    const item = document.createElement("li");
    item.className = "todo-item";
    item.dataset.id = todo.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.dataset.action = "toggle";
    checkbox.setAttribute("aria-label", `标记${todo.text}`);

    const label = document.createElement("span");
    label.className = "todo-text";
    //textContent会把输入当成普通文本，避免把用户输入当成HTML执行
    label.textContent = todo.text;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "text-button danger";
    deleteButton.dataset.action = "delete";
    deleteButton.textContent = "删除";

    item.append(checkbox, label, deleteButton);
    return item;
}

function renderTodos() {
    const fragment = document.createDocumentFragment();
    todos.forEach((todo) => fragment.append(createTodoElement(todo)));
    list.replaceChildren(fragment);
    updateStats();
}

function addTodo(text) {
    const cleanText = text.trim();
    if (cleanText.length < 2) {
        announce("任务至少需要2个字符");
        input.focus();
        return;
    }
    if (todos.some((todo) => todo.text === cleanText)) {
        announce("已经有同名任务");
        return;
    }

    todos = [
        {
            id: createId(),
            text: cleanText,
            completed: false,
            createdAt: new Date().toISOString(),
        },
        ...todos,
    ];
    saveTodos();
    renderTodos();
    form.reset();
    announce(`已经添加任务：${cleanText}`);
    input.focus();
}

form.addEventListener("submit", (event) => {
    //表单默认提交会刷新页面，这里先阻止默认行为
    event.preventDefault();
    addTodo(input.value);
});

list.addEventListener("click", (event) => {
    //事件委托：子元素很多时只在父元素上监听一次
    const button = event.target.closest("[data-action]");
    if (!button || button.dataset.action !== "delete") return;

    const item = button.closest(".todo-item");
    const todo = todos.find((current) => current.id === item.dataset.id);
    if (!todo) return;

    todos = todos.filter((current) => current.id !== todo.id);
    saveTodos();
    renderTodos();
    announce(`已经删除任务：${todo.text}`);
});

list.addEventListener("change", (event) => {
    if (event.target.dataset.action !== "toggle") return;

    const item = event.target.closest(".todo-item");
    todos = todos.map((todo) =>
        todo.id === item.dataset.id
            ? { ...todo, completed: event.target.checked }
            : todo,
    );

    saveTodos();
    renderTodos();
    announce(event.target.checked ? "任务已经完成" : "任务已经恢复");
});

tipButton.addEventListener("click", async () => {
    tipButton.disabled = true;
    tipText.textContent = "正在加载...";

    //AbortController让fetch在超时后主动取消，避免一直等待
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    try {
        const response = await fetch("https://api.github.com/zen", {
            headers: { Accept: "text/plain" },
            signal: controller.signal,
        });

        if (!response.ok) {
            throw new Error(`HTTP状态码：${response.status}`);
        }

        tipText.textContent = await response.text();
    } catch (error) {
        const message = error.name === "AbortError" ? "请求超时" : "网络请求失败";
        tipText.textContent = `${message}，可以稍后重试`;
        console.error(error);
    } finally {
        clearTimeout(timeoutId);
        tipButton.disabled = false;
    }
});

renderTodos();

