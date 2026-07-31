//! Робить компонент клиентским 'use client';
'use client';

// import NoteList from '@/components/NoteList/NoteList';
// // 1. Імпортуємо функцію
// import { getNotes, Note } from '@/lib/api';
// import { useState } from 'react';

//! Пример серверного рендера компонента SSR (Server-Side Rendering)
//*

// // 2. Робимо фукнцію асинхронною
// const Notes = async () => {
//   // 3. Виконуємо запит
//   const response = await getNotes();
//   console.log('notes', response);

//   return (
//     <section>
//       <h1>Notes List</h1>
//       {response?.notes?.length > 0 && <NoteList notes={response.notes} />}
//     </section>
//   );
// };

//*

//!  Це приклад клієнтського рендерингу – CSR (Client-Side Rendering):

// HTML спочатку містить тільки базову структуру
// Дані підвантажуються вже в браузері
// Браузер показує результат після запиту

//! На відміну від SSR, тут контент не передається від сервера одразу. Це дає більше динаміки, але гірше підходить для SEO.
// У Next.js існують серверні та клієнтські компоненти.
// Щоб зробити компонент клієнтським, потрібно вказати 'use client'.
// У клієнтських компонентах доступні всі React-хуки та логіка.

//*

// const Notes = () => {
//   const [notes, setNotes] = useState<Note[]>([]);
//   const handleClick = async () => {
//     const response = await getNotes();
//     if (response?.notes) {
//       setNotes(response.notes);
//     }
//   };
//   return (
//     <section>
//       <h1>Notes List</h1>
//       <button onClick={handleClick}>Get my notes</button>
//       {notes.length > 0 && <NoteList notes={notes} />}
//     </section>
//   );
// };

// export default Notes;
//*
