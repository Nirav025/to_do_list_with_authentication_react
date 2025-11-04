import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


const API_URL = "http://localhost:3000/taskList";

let userId = localStorage.getItem("userId");


export const createTask = createAsyncThunk("/createTask", async (data) => {
  const newTask = { ...data, userId };
  const res = await axios.post(API_URL, newTask);
  return res.data;
});


export const viewTask = createAsyncThunk("/viewTask", async () => {
  const res = await axios.get(API_URL);
  const filterData = res.data.filter((task) => task.userId === userId);
  return filterData;
});


export const deleteTask = createAsyncThunk("/deleteTask", async (id) => {
  await axios.delete(`${API_URL}/${id}`);
  return { id };
});


export const updateTask = createAsyncThunk("/updateTask", async (data) => {
  const res = await axios.put(`${API_URL}/${data.id}`, data);
  return res.data;
});




const taskSlice = createSlice({

  name: "task",

  initialState: {
    taskList: [],
  },

  reducers: {},

  extraReducers: (res) => {
    res
      .addCase(createTask.fulfilled, (state, action) => {
        state.taskList.push(action.payload);
      })

      .addCase(viewTask.fulfilled, (state, action) => {
        state.taskList = action.payload;
      })

      .addCase(deleteTask.fulfilled, (state, action) => {
        const { id } = action.payload;
        state.taskList = state.taskList.filter((task) => task.id !== id);
      })

      .addCase(updateTask.fulfilled, (state, action) => {
        const updated = action.payload;
        const index = state.taskList.findIndex((task) => task.id === updated.id);
        if (index !== -1) {
          state.taskList[index] = updated;
        } else {
          alert("Task Not Found...");
        }
      });
  },
});

export default taskSlice.reducer;
