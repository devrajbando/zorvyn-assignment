import { useApp } from "./context/AppContext.jsx";
import Sidebar from "./components/sideBar.jsx";
// import OverView from "./tabs/overView.jsx";
// import Transaction from "./tabs/transaction.jsx";
// import Insights from "./tabs/insights.jsx";

export default function App() {
  const { activePage } = useApp();

  const renderPage = () => {
    switch (activePage) {
      case "overview":     return <OverView />;
      case "transactions": return <Transaction />;
      case "insights":     return <Insights />;
      default:             return <OverView />;
    }
  };

  return (
    <div style={styles.root}>
      <Sidebar />
      {/* <main style={styles.main}>
        {renderPage()}
      </main> */}
    </div>
  );
}

const styles = {
  root: {
    display: "flex",
    height: "100vh",
    width: "100vw",
    overflow: "hidden",
    background: "#0d0f1a",
    fontFamily: "'Inter', sans-serif",
  },
  main: {
    flex: 1,
    background: "#111320",
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    minWidth: 0,
  },
};