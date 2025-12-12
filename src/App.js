import "./App.css";
import TodoList from "./components/TodoList";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { TodosContext } from "./contexts/todosContext";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { ToastProvider } from "./contexts/ToastContext";
import TodosProvider from "./contexts/todosContext";
const theme = createTheme({
  typography: {
    fontFamily: ["Alexandria"],
  },
  palette: {
    primary: {
      main: "#f89811ff",
    },
  },
});

const initialTodos = [
  {
    id: uuidv4(),
    title: "قراءة كتاب",
    details: "تفاصيل المهمة الجديدة",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: "قراءة كتاب",
    details: "تفاصيل المهمة الجديدة",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: "قراءة كتاب",
    details: "تفاصيل المهمة الجديدة",
    isCompleted: false,
  },
];

function App() {
  const [todos, setTodos] = useState(initialTodos);



  return (
    <ThemeProvider theme={theme}>
      <TodosProvider>
        <ToastProvider>
          <div
            className="App"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              background: "#191b1f",
              height: "100vh",
              direction: "rtl",
              position: "relative",
            }}
          >

            <Box
              sx={{
                position: "absolute",
                top: 20,
                left: 20,
                width: 70,
                height: 70,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #00cfff, #ff7f50)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: 5,
              }}
            >
              <Typography
                variant="h6"
                sx={{
                  color: "white",
                  fontWeight: "bold",
                }}
              >
                T
              </Typography>
            </Box>



            <TodoList />



          </div>
        </ToastProvider>
      </TodosProvider>

    </ThemeProvider >

  );
}

export default App;
