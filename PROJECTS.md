# 📄 Project Brief

**Project Name:** Option-to-Prompt Converter

---

## 🎯 Background

Users want to create automation tasks in a simple way: by selecting a **platform** (Instagram, Facebook, LinkedIn, etc.), choosing an **action** (post, scrape, message, etc.), and filling in the required **variables** (e.g., `content`, `username`).
To be usable by an LLM, these user selections must be converted into a well-structured final prompt following predefined templates.

---

## 🎯 Objectives

1. Build a converter system that transforms a combination of **platform + action + user input** into a final LLM-ready prompt.
2. Ensure each generated prompt follows a consistent predefined template.
3. Provide error handling for unsupported tasks or missing variables.
4. Offer flexibility to add new mappings without modifying code (e.g., via database).

---

## Flow

```plantuml
@startuml
start

:User pilih platform (Instagram, Facebook, LinkedIn, dll);
:User pilih action (post, scrape, message, dll);
:User isi variabel yang diminta;

if (Apakah platform+action ada di mapping?) then (Ya)
  :Ambil template prompt;
  if (Semua placeholder terisi?) then (Ya)
    :Replace placeholder dengan input user;
    :Hasilkan prompt final;
    :Tampilkan / kembalikan prompt ke sistem;
  else (Tidak)
    :Error -> "Missing required variable(s)";
  endif
else (Tidak)
  :Error -> "Unsupported task";
endif

stop
@enduml
```

---

## 🔑 Scope

### 1. Frontend

* Dropdown menu for selecting **platform** (Instagram, Facebook, LinkedIn, etc.).
* Dropdown menu for selecting **action** based on the chosen platform.
* Dynamic form fields for filling in variables required by each action.
* *Preview Prompt* button → calls backend API.
* Display of generated prompt preview or error message.

### 2. Backend

* **Prompt Template Mapping**

  * Hardcoded dictionary/object OR stored in a database (`task_templates`).
  * Templates support placeholders like `{content}`, `{username}`, `{recipient}`, etc.

* **Prompt Converter API**

  * Input: `{platform, action, variables}`
  * Output: `{prompt}` or `{error}`

* **Validation**

  * Check whether platform+action combination exists in the mapping.
  * Validate that all placeholders are filled with user-provided variables.

* **Prompt Generator**

  * Replace placeholders `{}` with the corresponding user values.
  * Return the final prompt string.

* **(Optional) Admin API**

  * CRUD for managing prompt templates (add/update/delete mappings).

---

## 📦 Example

### Request

```json
{
  "platform": "instagram",
  "action": "post",
  "variables": {
    "content": "Hello world!"
  }
}
```

### Response

```json
{
  "prompt": "Create a new Instagram post with the following text: Hello world!"
}
```

### Error Response

```json
{
  "error": "Missing required variable: content"
}
```

---

## ⚙️ Tech Stack (suggested)

* **Frontend:** VueJS (for input & preview UI), with Shadcn for Vue for the Design System.
* **Backend:** Node.js/Express or Golang (for the converter API).
* **Database:** PostgreSQL. 
* **Database (optional):** PostgreSQL to store template mappings.
