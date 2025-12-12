import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Unstable_Grid2";
import CheckIcon from "@mui/icons-material/Check";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import IconButton from "@mui/material/IconButton";
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";
import { useContext, useState } from "react";
import { useTodosDispatch } from "../contexts/todosContext";
import { ToastContext } from "../contexts/ToastContext";
import { type } from "@testing-library/user-event/dist/type";


export default function Todo({ todo, showDelete, showupdate }) {
  const [updatedTodo, setupdatedTodo] = useState({ title: "", details: "" });
  const dispatch = useTodosDispatch();
  const { ShowHideToast } = useContext(ToastContext)


  function handleCheckClick() {
    dispatch({ type: "toggledCompleted", payload: todo })
    ShowHideToast("تم التعديل بنجاح")
  }

  function handleDeletClick() {
    showDelete(todo);
  }

  function handleUpdateClick() {
    setupdatedTodo({ title: todo.title, details: todo.details });
    showupdate(todo)
  }

  return (
    <>
      {/* Dialog الحذف */}


      {/* Dialog التعديل */}

      {/* البطاقة */}
      <Card
        sx={{
          minWidth: 275,
          background: todo.isCompleted
            ? "linear-gradient(135deg, #ff600bff, #ffaf26ff)" // بنفسجي → أزرق داكن
            : "linear-gradient(135deg, #03a9f4, #00bcd4)", // أزرق سماوي → فيروزي
          color: "white",
          mt: 3,
          borderRadius: 3,
          boxShadow: 6,
          transition: "0.3s",
          "&:hover": { boxShadow: 10, transform: "scale(1.02)" },
        }}
      >
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid xs={8}>
              <Typography
                variant="h6"
                sx={{
                  textAlign: "right",
                  textDecoration: todo.isCompleted ? "line-through" : "none",
                  fontWeight: "bold",
                }}
              >
                {todo.title}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  textAlign: "right",
                  opacity: todo.isCompleted ? 0.7 : 1,
                }}
              >
                {todo.details}
              </Typography>
            </Grid>

            {/* أزرار الأكشن */}
            <Grid xs={4} display="flex" justifyContent="space-around">
              <IconButton
                aria-label="check"
                onClick={handleCheckClick}
                sx={{
                  color: todo.isCompleted ? "white" : "#4527b0ff",
                  background: todo.isCompleted ? "#00ddffff" : "white",
                  border: "solid #ffffffff 2px",
                  "&:hover": {
                    background: todo.isCompleted ? "#1f72a2ff" : "#f3e5f5",
                  },
                }}
              >
                <CheckIcon />
              </IconButton>

              <IconButton
                aria-label="update"
                sx={{
                  color: "#4caf50",
                  background: "white",
                  border: "solid #4caf50 2px",
                  "&:hover": { background: "#e8f5e9" },
                }}
                onClick={handleUpdateClick}
              >
                <ModeEditOutlineOutlinedIcon />
              </IconButton>

              <IconButton
                aria-label="delete"
                sx={{
                  color: "#e91e63",
                  background: "white",
                  border: "solid #e91e63 2px",
                  "&:hover": { background: "#fce4ec" },
                }}
                onClick={handleDeletClick}
              >
                <DeleteOutlineOutlinedIcon />
              </IconButton>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}
