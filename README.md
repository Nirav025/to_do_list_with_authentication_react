# ✅ To-Do List App  

This project is a **Multi-Page To-Do List Application** built using **React**, **Redux Toolkit**, and **React Thunk**, with **JSON Server** for data storage.  
It includes **authentication**, ensuring that each user can only view, add, update, and delete **their own tasks**.  
Users can also set **task priority levels** such as High, Medium, or Low.  

---

## 🚀 Features  

* 🔐 **User Authentication** — Each user has their own private task list  
* 📝 **Add, Update, and Delete Tasks** easily  
* 🎯 **Task Priority System** — Assign High, Medium, or Low priority to tasks  
* 📄 **Multi-Page Navigation** — Includes Home, Add Task, Sign Up, and Sign In pages  
* 💾 **Data Stored in JSON Server** — All tasks are saved and fetched via a REST API  
* ⚡ **Redux Thunk Integrated** — For managing asynchronous API calls  
* 🎨 **Modern Responsive UI** with consistent gradient color theme  

---

## 🛠️ Tech Stack  

<p align="left">
  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg" alt="React" width="40" height="40"/>  
  <b>React</b> — For building the interactive user interface  
  <br/><br/>

  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/redux/redux-original.svg" alt="Redux" width="40" height="40"/>  
  <b>Redux Toolkit + Thunk</b> — For centralized state management and async API operations  
  <br/><br/>

  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg" alt="JavaScript" width="40" height="40"/>  
  <b>JavaScript (ES6)</b> — Core language for logic and interactivity  
  <br/><br/>

  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/bootstrap/bootstrap-plain-wordmark.svg" alt="Bootstrap" width="40" height="40"/>  
  <b>Bootstrap</b> — Responsive layout and form styling  
  <br/><br/>

  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/json/json-original.svg" alt="JSON Server" width="40" height="40"/>  
  <b>JSON Server</b> — Used as a mock backend REST API for CRUD operations  
</p>

---

## 📸 Project Preview  

### 🏠 Home Page  
<img src="./public/output/home.png" alt="Home Page"/>

### ➕ Add Task Page  
<img src="./public/output/addtask.png" alt="Add Task Page"/>

### 🧍‍♂️ Sign Up Page  
<img src="./public/output/signup.png" alt="Sign Up Page"/>

### 🔑 Sign In Page  
<img src="./public/output/signin.png" alt="Sign In Page"/>

---

## ⚙️ How It Works  

1. A user signs up or logs in using authentication.  
2. Each logged-in user has a **unique user ID** stored in `localStorage`.  
3. Tasks are stored in `JSON Server (db.json)` under the endpoint `/taskList`.  
4. Redux Thunk handles all **async operations** like fetching, adding, updating, and deleting tasks.  
5. The UI automatically updates on each action — all tied to that specific user.  

---


