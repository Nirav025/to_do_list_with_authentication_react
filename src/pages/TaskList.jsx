import React, { useEffect } from "react";
import { viewTask, deleteTask } from "../features/taskSlice";
import { useDispatch, useSelector } from "react-redux";
import { FaTrash } from "react-icons/fa";
import { FaPencil } from "react-icons/fa6";
import { NavLink } from "react-router-dom";





const TaskList = () => {
  
  const { taskList } = useSelector((state) => state);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(viewTask());
  }, [dispatch]);

  function trash(id) {
    dispatch(deleteTask(id));
  }

  return (
    <>
      <div className="tasklist-container">
        <div className="container py-4">
          <div className="row g-4">
            {taskList.length === 0 ? (
              <h3 className="text-center text-muted">No tasks yet 📝</h3>
            ) : (
              taskList.map((ele, index) => (
                <div className="col-lg-4 col-md-6" key={index}>
                  <div className="task-card p-4 rounded">
                    <h4 className="task-title">{ele.task_title}</h4>
                    <span
                      className={`priority-tag ${
                        ele.task_priority === "High"
                          ? "high"
                          : ele.task_priority === "Medium"
                          ? "medium"
                          : "low"
                      }`}
                    >
                      {ele.task_priority}
                    </span>

                    <div className="d-flex justify-content-between align-items-center mt-3">
                      <button
                        className="btn icon-btn delete-btn"
                        onClick={() => trash(ele.id)}
                      >
                        <FaTrash />
                      </button>

                      <NavLink
                        className="btn icon-btn edit-btn"
                        to={`/updateTask/${ele.id}`}
                      >
                        <FaPencil />
                      </NavLink>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default TaskList;
