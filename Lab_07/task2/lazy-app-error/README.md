# Lazy Loading с Error Boundary — Лабораторная 7.2

React-приложение с **разделением кода (code splitting)** и обработкой ошибок с помощью **Error Boundary**.

## Что такое Error Boundary?

**Error Boundary** — это компонент React, который перехватывает JavaScript-ошибки в дереве дочерних компонентов и показывает запасной интерфейс (fallback UI) вместо того, чтобы “уронить” всё приложение.

## Когда использовать Error Boundary?

- Для обработки ошибок в компонентах, загружаемых через `lazy()`
- Чтобы предотвратить падение всего приложения из-за ошибки в одной части
- Для отображения понятных пользователю сообщений об ошибках

## Возможности

- `ErrorBoundary.tsx` — классовый компонент с `getDerivedStateFromError`
- Fallback UI при ошибке с возможностью **повторить попытку (retry)**
- `Suspense` со спиннером загрузки

## Компоненты

- `ErrorBoundary` — перехватывает ошибки и показывает fallback
- `LoadingSpinner` — отображается во время загрузки lazy-компонентов
- `ErrorFallback` — отображается при возникновении ошибки


```bash
npm install
npm install react-router-dom
npm run dev
```
