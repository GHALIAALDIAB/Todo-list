import * as React from "react";
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Grid from "@mui/material/Unstable_Grid2";
import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";
import { v4 as uuidv4 } from "uuid";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";

// Components
import Todo from "./Todo";

// OTHERS
import { useTodos, useTodosDispatch } from "../contexts/todosContext";
import { ToastContext } from "../contexts/ToastContext";
import { useContext, useState, useEffect, useMemo } from "react";


function TodoList() {
  const todos = useTodos();
  const dispatch = useTodosDispatch();
  const { ShowHideToast } = useContext(ToastContext);
  const [titleInput, setTitleInput] = useState("");
  const [displayedTodoType, setDisplayedTodoType] = useState("all");
  const [showDeletDialog, setshowDeletDialog] = useState(false);
  const [dialogtodo, setDialogTodo] = useState({ title: "", details: "" });
  const [showupdateDialog, setshowupdateDialog] = useState(false);

  useEffect(() => {
    dispatch({ type: "get" });
  }, []);

  function changeDisplayedType(event, newType) {
    if (newType !== null) {
      setDisplayedTodoType(newType);
    }
  }

  function handleAddClick() {
    dispatch({ type: "added", payload: { newTitle: titleInput } });
    setTitleInput("");
    ShowHideToast("تمت الإضافة بنجاح")
  }

  function openUpdateDialog(todo) {
    setDialogTodo(todo);
    setshowupdateDialog(true);
  }

  function openDeletDialog(todo) {
    setDialogTodo(todo);
    setshowDeletDialog(true);
  }

  const CompletedTodos = useMemo(() => {
    return todos.filter((t) => t.isCompleted);
  }, [todos]);

  const IncompletedTodos = useMemo(() => {
    return todos.filter((t) => !t.isCompleted);
  }, [todos]);

  let filteredTodos = todos;
  if (displayedTodoType === "completed") {
    filteredTodos = CompletedTodos;
  } else if (displayedTodoType === "nonCompleted") {
    filteredTodos = IncompletedTodos;
  }

  // handlers
  function handleDeletDialogClose() {
    setshowDeletDialog(false);
  }

  function handleDeletConfirm() {
    dispatch({ type: "deleted", payload: { deletedTodoId: dialogtodo.id } });
    setshowDeletDialog(false);
    ShowHideToast("تم الحذف بنجاح")
  }

  function handleupdateClose() {
    setshowupdateDialog(false);
  }

  function handleUpdateConfirm() {
    dispatch({ type: "updated", payload: { updatedTodo: dialogtodo } });
    setshowupdateDialog(false);
    ShowHideToast("تم التعديل بنجاح")
  }

  return (
    <>
      {/* delete dialog */}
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

      {/* update dialog */}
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
              value={dialogtodo.title}
              onChange={(e) =>
                setDialogTodo({ ...dialogtodo, title: e.target.value })
              }
            />
            <TextField
              margin="dense"
              label="التفاصيل"
              fullWidth
              variant="outlined"
              value={dialogtodo.details}
              onChange={(e) =>
                setDialogTodo({ ...dialogtodo, details: e.target.value })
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

      <Container sx={{ mt: 5 }} >
        <Card
          sx={{
            maxWidth: "275",
            maxHeight: "80vh",
            overflowY: "scroll",
            backgroundColor: "#fdfdfdff",
            boxShadow: 3,
            borderRadius: 3,
            p: 2,
          }}
        >
          <CardContent>
            <Typography
              variant="h3"
              sx={{
                fontWeight: "bold",
                textAlign: "center",
                mb: 2,
                background: "linear-gradient( #00bbffff, #ff7f50)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              TodoList
            </Typography>

            <Divider />

            <ToggleButtonGroup
              value={displayedTodoType}
              exclusive
              onChange={changeDisplayedType}
              sx={{ mt: 3, display: "flex", justifyContent: "center" }}
            >
              <ToggleButton value="nonCompleted" sx={{ px: 5 }}>
                nonCompleted
              </ToggleButton>
              <ToggleButton value="completed" sx={{ px: 5 }}>
                completed
              </ToggleButton>
              <ToggleButton value="all" sx={{ px: 5 }}>
                all
              </ToggleButton>
            </ToggleButtonGroup>

            {/* عرض المهام */}
            <Stack spacing={2} sx={{ mt: 2 }}>
              {filteredTodos.map((t) => (
                <Todo
                  key={t.id}
                  todo={t}
                  showDelete={openDeletDialog}
                  showupdate={openUpdateDialog}
                />
              ))}
            </Stack>

            {/* إدخال مهمة جديدة */}
            <Grid container spacing={2} sx={{ mt: 3 }}>
              <Grid xs={8}>
                <TextField
                  fullWidth
                  label="Title Task"
                  variant="outlined"
                  value={titleInput}
                  onChange={(e) => setTitleInput(e.target.value)}
                />
              </Grid>
              <Grid xs={4}>
                <Button
                  fullWidth
                  variant="contained"
                  color="primary"
                  sx={{ height: "100%" }}
                  onClick={handleAddClick}
                  disabled={titleInput.trim() === ""}
                >
                  Add
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Container>
    </>
  );
}

export default TodoList;
