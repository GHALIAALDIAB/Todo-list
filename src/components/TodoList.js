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

// Components
import Todo from "./Todo";

// OTHERS
import { TodosContext } from "../contexts/todosContext";
import { useContext, useState, useEffect } from "react";

function TodoList() {
  const { todos, setTodos } = useContext(TodosContext);
  const [titleInput, setTitleInput] = useState("");
  const [displayedTodoType, setDisplayedTodoType] = useState("all");

  const CompletedTodos = todos.filter((t) => t.isCompleted);
  const IncompletedTodos = todos.filter((t) => !t.isCompleted);

  useEffect(() => {
    const storedTodos = localStorage.getItem("todos") ?? [];
    if (storedTodos) {
      setTodos(JSON.parse(storedTodos));
    }
  }, []);

  function changeDisplayedType(event, newType) {
    if (newType !== null) {
      setDisplayedTodoType(newType);
    }
  }

  function handleAddClick() {
    const newTodo = {
      id: uuidv4(),
      title: titleInput,
      details: "",
      isCompleted: false,
    };
    setTodos([...todos, newTodo]);
    localStorage.setItem("todos", JSON.stringify([...todos, newTodo]));
    setTitleInput("");
  }

  // فلترة حسب النوع المختار
  let filteredTodos = todos;
  if (displayedTodoType === "completed") {
    filteredTodos = CompletedTodos;
  } else if (displayedTodoType === "nonCompleted") {
    filteredTodos = IncompletedTodos;
  }

  return (
    <Container sx={{ mt: 5 }}>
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

          {/* عرض المهام بشكل مرتب */}
          <Stack spacing={2} sx={{ mt: 2 }}>
            {filteredTodos.map((t) => (
              <Todo key={t.id} todo={t} />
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
  );
}

export default TodoList;
