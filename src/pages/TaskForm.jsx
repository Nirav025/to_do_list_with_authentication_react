import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { createTask, updateTask, viewTask } from "../features/taskSlice";
import { useNavigate, useParams } from "react-router-dom";


const taskListPriority = ["High", "Medium", "Low"];

const TaskForm = () => {
  const { register, handleSubmit, reset } = useForm();
  const dispatch = useDispatch();
  const redirect = useNavigate();
  const { id } = useParams();
  const { taskList } = useSelector((state) => state);
  const singleTask = taskList.find((task) => task.id === id);

  useEffect(() => {
    dispatch(viewTask());
    reset(singleTask);
  }, [dispatch, id]);

  function Add(data) {
    if (id == null) {
      dispatch(createTask(data));
    } else {
      dispatch(updateTask(data));
    }
    reset();
    redirect("/");
  }

  return (
    <>
      <div className="task-container">
        <form
          id="myForm"
          className="task-form  p-4 rounded"
          onSubmit={handleSubmit(Add)}
        >
          <h2 className="text-center mb-4 form-title">
            {id ? "Update Task ✏️" : "Add New Task 📝"}
          </h2>

          <div className="mb-3">
            <label htmlFor="mySelect" className="form-label fw-semibold">
              Select Priority
            </label>
            <select
              className="form-select custom-select"
              {...register("task_priority")}
              required
            >
              <option value="" disabled>
                -- Select Priority --
              </option>
              {taskListPriority.map((ele, i) => (
                <option key={i} value={ele}>
                  {ele}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-3">
            <label htmlFor="myInput" className="form-label fw-semibold">
              Task Title
            </label>
            <input
              type="text"
              {...register("task_title")}
              className="form-control custom-input"
              placeholder="Enter task title..."
              required
            />
          </div>

          <button className="btn custom-btn w-100">
            {id ? "Update Task" : "Add Task"}
          </button>
        </form>
      </div>
    </>
  );
};

export default TaskForm;
