# Task Manager - Гид разработчика

## 🎯 Текущая задача
**Настройка структуры проекта и роутинга**

---

## ✅ Сделано сегодня (2026-01-01)

### Frontend
- ✅ Создана структура роутов в `App.jsx`
  - Публичные роуты: `/login`, `/signUp`
  - Защищенные роуты для админа: `/admin/dashboard`, `/admin/tasks`, `/admin/create-task`, `/admin/users`
  - Защищенные роуты для пользователя: `/user/dashboard`, `/user/tasks`, `/user/task-details/:id`

- ✅ Создан компонент `PrivateRoute.jsx` (пока без логики авторизации)
  - Принимает параметр `allowedRoles`
  - Временно просто отображает вложенные роуты через `<Outlet/>`

- ✅ Исправлены ошибки линтера
  - Убран некорректный компонент с кириллицей `<Не найдено />`
  - Добавлено временное использование `allowedRoles` через `console.log`

### Структура страниц
- Созданы заглушки компонентов (пока просто с текстом):
  - Auth: `Login`, `SignUp`
  - Admin: `Dashboard`, `ManagerTasks`, `CreateTask`, `ManagerUsers`
  - User: `UserDashboard`, `MyTasks`, `ViewTaskDetails`

---

## 🐛 Известные проблемы и TODO

### Критично (нужно сделать в первую очередь)
- [ ] **Настроить авторизацию**
  - Создать `AuthContext` для хранения состояния пользователя
  - Реализовать логику проверки в `PrivateRoute`
  - Добавить redirect на `/login` для неавторизованных

- [ ] **Backend API**
  - Настроить MongoDB подключение
  - Создать модель User
  - API для регистрации (`POST /api/auth/signup`)
  - API для логина (`POST /api/auth/login`)
  - Middleware для проверки JWT токенов

### Средний приоритет
- [ ] Реализовать форму логина (`Login.jsx`)
- [ ] Реализовать форму регистрации (`SignUp.jsx`)
- [ ] Добавить страницу 404 для несуществующих роутов
- [ ] Настроить защиту роутов по ролям (admin/user)

### Низкий приоритет
- [ ] Добавить стили и UI библиотеку (например, Tailwind CSS)
- [ ] Настроить переменные окружения (.env)


## 🔧 Технический стек

### Frontend
- React 18
- React Router v6
- Vite (dev server)

### Backend (планируется)
- Node.js + Express
- MongoDB + Mongoose
- JWT для авторизации
- bcrypt для хеширования паролей

---

## 📝 План на следующий раз

1. **Создать AuthContext**
   - Хранить: `user`, `isAuthenticated`, `login()`, `logout()`
   - Сохранять токен в localStorage

2. **Настроить PrivateRoute с реальной проверкой**
   - Проверять `isAuthenticated`
   - Проверять роль пользователя
   - Redirect на `/login` если не авторизован

3. **Backend: API для авторизации**
   - Настроить Express сервер
   - Подключить MongoDB
   - Создать модели User и Task
   - Реализовать регистрацию и логин

---

## 💡 Важные заметки

- Проект для одиночной разработки
- Роли пользователей: `admin`, `user`
- Admin может управлять задачами и пользователями
- User может только просматривать свои задачи

---

## 🗂️ Структура проекта

```
TM/
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Auth/
│   │   │   │   ├── Login.jsx
│   │   │   │   └── SignUp.jsx
│   │   │   ├── Admin/
│   │   │   │   ├── Dashboard.jsx
│   │   │   │   ├── ManagerTasks.jsx
│   │   │   │   ├── CreateTask.jsx
│   │   │   │   └── ManagerUsers.jsx
│   │   │   └── User/
│   │   │       ├── UserDashboard.jsx
│   │   │       ├── MyTasks.jsx
│   │   │       └── ViewTaskDetails.jsx
│   │   ├── routes/
│   │   │   └── PrivateRoute.jsx
│   │   └── App.jsx
│   └── package.json
└── backend/ (будет создан позже)
```

---

**Последнее обновление:** 2026-01-01
**Статус проекта:** 🟡 В разработке (5% готовности)
