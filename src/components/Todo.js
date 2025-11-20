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
import { TodosContext } from "../contexts/todosContext";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  TextField,
} from "@mui/material";

export default function Todo({ todo }) {
  const [showDeletDialog, setshowDeletDialog] = useState(false);
  const [showupdateDialog, setshowupdateDialog] = useState(false);
  const [updatedTodo, setupdatedTodo] = useState({ title: "", details: "" });
  const { todos, setTodos } = useContext(TodosContext);

  function handleCheckClick() {
    const updatedTodos = todos.map((t) =>
      t.id === todo.id ? { ...t, isCompleted: !t.isCompleted } : t
    );
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  }

  function handleDeletClick() {
    setshowDeletDialog(true);
  }
  function handleDeletDialogClose() {
    setshowDeletDialog(false);
  }
  function handleupdateClose() {
    setshowupdateDialog(false);
  }
  function handleDeletConfirm() {
    const updatedTodos = todos.filter((t) => t.id !== todo.id);
    setTodos(updatedTodos);
    setshowDeletDialog(false);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  }

  function handleUpdateConfirm() {
    const updatedTodos = todos.map((t) =>
      t.id === todo.id
        ? { ...t, title: updatedTodo.title, details: updatedTodo.details }
        : t
    );
    setTodos(updatedTodos);
    setshowupdateDialog(false);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  }

  function handleUpdateClick() {
    setupdatedTodo({ title: todo.title, details: todo.details });
    setshowupdateDialog(true);
  }

  return (
    <>
      {/* Dialog الحذف */}
      <Dialog
        style={{ direction: "rtl" }}
        open={showDeletDialog}
        onClose={handleDeletDialogClose}
      >
        <DialogTitle>هل أنت متأكد من رغبتك في حذف المهمة؟</DialogTitle>
        <DialogContent>
          <DialogContentText>
            لا يمكنك التراجع عن الحذف بعد تأكيده
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button color="error" onClick={handleDeletConfirm}>
            حذف
          </Button>
          <Button onClick={handleDeletDialogClose}>إلغاء</Button>
        </DialogActions>
      </Dialog>

      {/* Dialog التعديل */}
      <Dialog open={showupdateDialog} onClose={handleupdateClose}>
        <DialogTitle>تعديل المهمة</DialogTitle>
        <DialogContent>
          <form>
            <TextField
              autoFocus
              required
              margin="dense"
              label="عنوان المهمة"
              fullWidth
              variant="outlined"
              value={updatedTodo.title}
              onChange={(e) =>
                setupdatedTodo({ ...updatedTodo, title: e.target.value })
              }
            />
            <TextField
              margin="dense"
              label="التفاصيل"
              fullWidth
              variant="outlined"
              value={updatedTodo.details}
              onChange={(e) =>
                setupdatedTodo({ ...updatedTodo, details: e.target.value })
              }
            />
          </form>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleupdateClose}>إغلاق</Button>
          <Button variant="contained" onClick={handleUpdateConfirm}>
            تأكيد
          </Button>
        </DialogActions>
      </Dialog>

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
