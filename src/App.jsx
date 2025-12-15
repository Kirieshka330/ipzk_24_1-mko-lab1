import React, { useState } from "react";

const Button = ({ children, onClick }) => (
  <button style={styles.button} onClick={onClick}>
    {children}
  </button>
);

const PageLayout = ({ title, children }) => (
  <div style={styles.page}>
    <h1>{title}</h1>
    <div>{children}</div>
  </div>
);

const StartPage = ({ onStart }) => (
  <PageLayout title="П’ятнашки">
    <p>Натисни кнопку, щоб почати гру</p>
    <Button onClick={onStart}>Почати</Button>
  </PageLayout>
);

const GamePage = ({ onFinish }) => (
  <PageLayout title="Гра">
    <div style={styles.board}>
      {Array.from({ length: 16 }).map((_, i) => (
        <div key={i} style={styles.tile}>
          {i === 15 ? "" : i + 1}
        </div>
      ))}
    </div>
    <Button onClick={onFinish}>Завершити</Button>
  </PageLayout>
);

const ResultPage = ({ onRestart }) => (
  <PageLayout title="Результат">
    <p>Гру завершено</p>
    <Button onClick={onRestart}>Ще раз</Button>
  </PageLayout>
);

export default function App() {
  const [page, setPage] = useState("start");

  if (page === "start") return <StartPage onStart={() => setPage("game")} />;
  if (page === "game") return <GamePage onFinish={() => setPage("result")} />;
  return <ResultPage onRestart={() => setPage("start")} />;
}

const styles = {
  page: {
    background: "#fff",
    padding: 20,
    borderRadius: 10,
    textAlign: "center",
  },
  board: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 60px)",
    gap: 5,
    justifyContent: "center",
    marginBottom: 20,
  },
  tile: {
    width: 60,
    height: 60,
    background: "#ddd",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
  },
  button: {
    padding: "10px 15px",
    cursor: "pointer",
  },
};