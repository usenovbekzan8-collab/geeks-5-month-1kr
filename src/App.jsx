import { Quiz } from "./components/Quiz/Quiz";


function App() {
  return (
    <div>
      <Quiz
        question="Назовите столицу Испании"
        options={["Бишкек", "Мадрид", "Рим", "Лиссабон"]}
        correctAnswer="Мадрид"
      />
    </div>
  );
}

export default App;
