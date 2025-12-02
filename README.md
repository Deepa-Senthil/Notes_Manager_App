# **Notes Manager App**

React + TypeScript + Redux Toolkit + Atomic Design + Formik + Yup + Vite

A fully functional Notes Manager Application built using React (TypeScript), implementing Atomic Design, Redux Toolkit, Formik, Yup, and LocalStorage persistence.

**Features**

Add Notes (Title + Description)

Form Validation (Formik + Yup)

Delete Notes

Search Notes

Persist Notes using LocalStorage

Atomic Design Component Architecture

Redux Toolkit for Global State

TypeScript for type-safety

Clean UI using Bootstrap

**Folder Structure**
src/
│
├── components/
│   ├── atoms/
│   │     ├── Input.tsx
│   │     ├── Textarea.tsx
│   │     ├── Button.tsx
│   │     └── Card.tsx
│   │
│   ├── molecules/
│   │     ├── NoteForm.tsx
│   │     └── SearchBar.tsx
│   │
│   ├── organisms/
│   │     └── NotesList.tsx
│   │
│   ├── templates/
│   │     └── NotesTemplate.tsx
│   │
│   └── pages/
│         └── NotesPage.tsx
│
├── redux/
│   ├── notesSlice.ts
│   └── store.ts
│
├── validations/
│   └── noteSchema.ts
│
├── utils/
│   └── localStorageMiddleware.ts
│
├── types/
│   ├── note.ts
│   └── automs.ts 
|___
│
├── App.tsx
└── main.tsx

# Atomic Design Breakdown

**Atoms**

Basic UI elements

Inputs

Textarea

Buttons

Cards

**Molecules**

Atoms grouped together

NoteForm

SearchBar

**Organisms**

Complex UI blocks

NotesList

**Templates**

Page layout

NotesTemplate

**Pages**

Final assembled UI

NotesPage

 Technologies Used
Tech	                       Purpose
React (Vite)               UI framework
TypeScript	               Static typing
Redux Toolkit	             State management
Formik                     Form handling
Yup	                       Validation
Bootstrap                  Styling
LocalStorage               Persistence

 Features & Flow

1️⃣ Add Notes

Title (min 3 chars)

Description (min 10 chars)

Validated with Yup

2️⃣ Delete Notes

Remove notes instantly from Redux & UI.

3️⃣ Search Notes

Filter notes dynamically by title.

4️⃣ Persist in LocalStorage

A custom Redux middleware stores notes.

Redux State Structure
{
  notes: INote[],
  searchQuery: string
}

Available Redux Actions:

addNote()

deleteNote()

setSearchQuery()

loadNotesFromStorage()

Validation Schema (Yup)
title: required, min 3
description: required, min 10


UI Layout (Bootstrap)

**Left Section**

Note Form

**Right Section**

Search Bar

Notes List

**Installation & Setup**

1. Install Dependencies
npm install

2. Run Project
npm run dev

