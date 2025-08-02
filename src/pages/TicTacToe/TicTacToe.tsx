import React, { useState, useEffect } from "react";
import { Button, Card, Typography, notification, Spin, Modal } from "antd";
import { PlusOutlined, DashboardOutlined } from "@ant-design/icons";
import { gameService } from "../../services/game-service";
import { GameSession } from "../../types/game.type";
import styles from "./ticTacToe.module.scss";
import { Navbar } from "../../components/Navbar";
import { useNavigate } from "react-router-dom";

const { Title, Text } = Typography;

const TicTacToe: React.FC = () => {
  const navigate = useNavigate();
  const [gameSession, setGameSession] = useState<GameSession | null>(null);
  const [loading, setLoading] = useState(false);
  const [gameLoading, setGameLoading] = useState(false);
  // const [showStartModal, setShowStartModal] = useState(false);
  const [api, contextHolder] = notification.useNotification();

  // Load current game on component mount
  useEffect(() => {
    loadCurrentGame();
  }, []);

  const loadCurrentGame = async () => {
    try {
      setLoading(true);
      const response = await gameService.getCurrentGame();
      setGameSession(response.gameSession);
    } catch (error: any) {
      if (error.message.includes("No active game session")) {
        setGameSession(null);
      } else {
        showError("Failed to load game", error.message);
      }
    } finally {
      setLoading(false);
    }
  };


  const startNewGame = async (isComputerFirst: boolean) => {
    try {
      setGameLoading(true);
      // setShowStartModal(false);

      // Start a new game
      await gameService.startGame(isComputerFirst);
      
      // Get the current game state (this will include computer's move if computer went first)
      const response = await gameService.getCurrentGame();
      setGameSession(response.gameSession);

      showSuccess(
        "New game started!",
        `Game started with ${isComputerFirst ? "computer" : "you"} going first`
      );
    } catch (error: any) {
      showError("Failed to start new game", error.message);
    } finally {
      setGameLoading(false);
    }
  };

  const makeMove = async (row: number, col: number) => {
    if (!gameSession || gameSession.gameState.isOver) return;

    // Determine if it's user's turn based on currentPlayer
    // User is "O" when computer goes first, "X" when user goes first
    const isUserTurn = gameSession.currentPlayer === (gameSession.isComputerFirst ? "O" : "X");
    
    if (!isUserTurn) {
      showError("Not your turn", "Please wait for the computer to make its move");
      return;
    }

    try {
      setGameLoading(true);
      const response = await gameService.makeMove(row, col);
      setGameSession(response.gameSession);

      if (response.gameSession.gameState.isOver) {
        if (response.gameSession.gameState.winner) {
          showSuccess(
            "Game Over!",
            `Winner: ${response.gameSession.gameState.winner}`
          );
        } else if (response.gameSession.gameState.isDraw) {
          showSuccess("Game Over!", "It's a draw!");
        }
      }
    } catch (error: any) {
      showError("Invalid move", error.message);
    } finally {
      setGameLoading(false);
    }
  };

  const showSuccess = (title: string, message: string) => {
    api.success({
      message: title,
      description: message,
      placement: "topRight",
    });
  };

  const showError = (title: string, message: string) => {
    api.error({
      message: title,
      description: message,
      placement: "topRight",
    });
  };

  const renderCell = (value: string, row: number, col: number) => {
    if (!gameSession) return null;

    // Determine if it's user's turn
    const isUserTurn = gameSession.currentPlayer === (gameSession.isComputerFirst ? "O" : "X");
    
    const isClickable =
      !gameSession.gameState.isOver &&
      isUserTurn &&
      value === "";

    return (
      <div
        key={`${row}-${col}`}
        className={`${styles.cell} ${isClickable ? styles.clickable : ""}`}
        onClick={() => isClickable && makeMove(row, col)}
      >
        <span className={styles.cellValue}>{value}</span>
      </div>
    );
  };

  const renderBoard = () => {
    if (!gameSession) return null;

    return (
      <div className={styles.board}>
        {gameSession.board.map((row, rowIndex) => (
          <div key={rowIndex} className={styles.row}>
            {row.map((cell, colIndex) =>
              renderCell(cell, rowIndex, colIndex)
            )}
          </div>
        ))}
      </div>
    );
  };

  // const renderGameInfo = () => {
  //   if (!gameSession) return null;

  //   // Determine user's symbol based on who went first
  //   const userSymbol = gameSession.isComputerFirst ? "O" : "X";
  //   const computerSymbol = gameSession.isComputerFirst ? "X" : "O";
    
  //   // Determine if it's user's turn
  //   const isUserTurn = gameSession.currentPlayer === userSymbol;
  //   const turnMessage = isUserTurn ? `Your turn (${userSymbol})` : `Computer's turn (${computerSymbol})`;

  //   return (
  //     <div className={styles.gameInfo}>
  //       <Text strong>You are: {userSymbol}</Text>
  //       <Text strong>Computer is: {computerSymbol}</Text>
  //       <Text strong>Current Player: {gameSession.currentPlayer}</Text>
  //       <Text>{turnMessage}</Text>
  //       <Text>
  //         Game State: {gameSession.gameState.isOver ? "Game Over" : "In Progress"}
  //       </Text>
  //       {gameSession.gameState.winner && (
  //         <Text type="success">Winner: {gameSession.gameState.winner}</Text>
  //       )}
  //       {gameSession.gameState.isDraw && (
  //         <Text type="warning">It's a draw!</Text>
  //       )}
  //     </div>
  //   );
  // };

  const renderStartGameButtons = () => {
    if (gameSession && !gameSession.gameState.isOver) return null;

    return (
      <div className={styles.startGameSection}>
        <Title level={3}>Start New Game</Title>
        <div className={styles.startButtons}>
          <Button
            type="primary"
            size="large"
            onClick={() => startNewGame(false)}
            loading={gameLoading}
            disabled={gameLoading}
          >
            I Go First (X)
          </Button>
          <Button
            type="default"
            size="large"
            onClick={() => startNewGame(true)}
            loading={gameLoading}
            disabled={gameLoading}
          >
            Computer Goes First (X)
          </Button>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <Spin size="large" />
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <div className={styles.container}>
        {contextHolder}
        <Card className={styles.gameCard}>
          <div className={styles.header}>
            <Title level={2}>Tic Tac Toe</Title>
            <div style={{ display: 'flex', gap: '8px' }}>
              <Button
                icon={<DashboardOutlined />}
                onClick={() => navigate("/app")}
                type="default"
              >
                Dashboard
              </Button>
              {/* <Button
                icon={<PlusOutlined />}
                onClick={() => setShowStartModal(true)}
                loading={gameLoading}
                disabled={gameLoading}
              >
                Start New Game
              </Button> */}
            </div>
          </div>

          {renderStartGameButtons()}

          {gameSession && (
            <>
              {/* {renderGameInfo()} */}
              {renderBoard()}

              {/* 254 to 262 is new code */}
              <div className={styles.gameOverSection}>
                  <Button
                    type="primary"
                    onClick={() => setGameSession(null)}
                    size="large"
                  >
                    Start New Game
                  </Button>
                </div>

              {/* {gameSession.gameState.isOver && (
                <div className={styles.gameOverSection}>
                  <Button
                    type="primary"
                    onClick={() => setGameSession(null)}
                    size="large"
                  >
                    Start New Game
                  </Button>
                </div>
              )} */}
            </>
          )}

          {/* {gameLoading && (
            <div className={styles.loadingOverlay}>
              <Spin size="large" />
              <Text>Processing move...</Text>
            </div>
          )} */}
        </Card>

        {/* Start New Game Modal */}
        {/* <Modal
          title="Start New Game"
          open={showStartModal}
          onCancel={() => setShowStartModal(false)}
          footer={null}
          centered
        >
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <Text
              style={{ fontSize: "16px", marginBottom: "20px", display: "block" }}
            >
              Who should go first?
            </Text>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
              <Button
                type="primary"
                size="large"
                onClick={() => startNewGame(false)}
                loading={gameLoading}
                disabled={gameLoading}
              >
                I Go First (X)
              </Button>
              <Button
                type="default"
                size="large"
                onClick={() => startNewGame(true)}
                loading={gameLoading}
                disabled={gameLoading}
              >
                Computer Goes First (X)
              </Button>
            </div>
          </div>
        </Modal> */}
      </div>
    </>
  );
};

export default TicTacToe;
