import React, { useState, useEffect } from "react";
import { Button, Card, Typography, notification, Spin, Modal } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { gameService } from "../../services/game-service";
import { GameSession } from "../../types/game.type";
import styles from "./ticTacToe.module.scss";

const { Title, Text } = Typography;

const TicTacToe: React.FC = () => {
  const [gameSession, setGameSession] = useState<GameSession | null>(null);
  const [loading, setLoading] = useState(false);
  const [gameLoading, setGameLoading] = useState(false);
  const [showStartModal, setShowStartModal] = useState(false);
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
      // If no active game, that's fine - user needs to start a new one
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
      setShowStartModal(false);
      // Start a new game with selected option
      await gameService.startGame(isComputerFirst);
      // Get the current game state
      const response = await gameService.getCurrentGame();
      setGameSession(response.gameSession);
      showSuccess("New game started!", `Game started with ${isComputerFirst ? 'computer' : 'you'} going first`);
    } catch (error: any) {
      showError("Failed to start new game", error.message);
    } finally {
      setGameLoading(false);
    }
  };

  const startGame = async (isComputerFirst: boolean) => {
    try {
      setGameLoading(true);
      const response = await gameService.startGame(isComputerFirst);
      setGameSession(response.gameSession);
      showSuccess("Game started!", `Game started with ${isComputerFirst ? 'computer' : 'you'} going first`);
    } catch (error: any) {
      showError("Failed to start game", error.message);
    } finally {
      setGameLoading(false);
    }
  };

  const makeMove = async (row: number, col: number) => {
    if (!gameSession || gameSession.gameState.isOver || gameSession.currentPlayer === "O") {
      return;
    }

    try {
      setGameLoading(true);
      const response = await gameService.makeMove(row, col);
      setGameSession(response.gameSession);
      
      // Check if game is over
      if (response.gameSession.gameState.isOver) {
        if (response.gameSession.gameState.winner) {
          showSuccess("Game Over!", `Winner: ${response.gameSession.gameState.winner}`);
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
    const isClickable = gameSession && 
                       !gameSession.gameState.isOver && 
                       gameSession.currentPlayer === "X" && 
                       value === "";

    return (
      <div
        key={`${row}-${col}`}
        className={`${styles.cell} ${isClickable ? styles.clickable : ''}`}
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
            {row.map((cell, colIndex) => renderCell(cell, rowIndex, colIndex))}
          </div>
        ))}
      </div>
    );
  };

  const renderGameInfo = () => {
    if (!gameSession) return null;

    return (
      <div className={styles.gameInfo}>
        <Text strong>Current Player: {gameSession.currentPlayer}</Text>
        <Text>Game State: {gameSession.gameState.isOver ? 'Game Over' : 'In Progress'}</Text>
        {gameSession.gameState.winner && (
          <Text type="success">Winner: {gameSession.gameState.winner}</Text>
        )}
        {gameSession.gameState.isDraw && (
          <Text type="warning">It's a draw!</Text>
        )}
      </div>
    );
  };

  const renderStartGameButtons = () => {
    if (gameSession && !gameSession.gameState.isOver) return null;

    return (
      <div className={styles.startGameSection}>
        <Title level={3}>Start New Game</Title>
        <div className={styles.startButtons}>
          <Button 
            type="primary" 
            size="large"
            onClick={() => startGame(false)}
            loading={gameLoading}
            disabled={gameLoading}
          >
            I Go First (X)
          </Button>
          <Button 
            type="default" 
            size="large"
            onClick={() => startGame(true)}
            loading={gameLoading}
            disabled={gameLoading}
          >
            Computer Goes First (O)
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
    <div className={styles.container}>
      {contextHolder}
      <Card className={styles.gameCard}>
        <div className={styles.header}>
          <Title level={2}>Tic Tac Toe</Title>
          <Button 
            icon={<PlusOutlined />} 
            onClick={() => setShowStartModal(true)}
            loading={gameLoading}
            disabled={gameLoading}
          >
            Start New Game
          </Button>
        </div>

        {renderStartGameButtons()}

        {gameSession && (
          <>
            {renderGameInfo()}
            {renderBoard()}
            
            {gameSession.gameState.isOver && (
              <div className={styles.gameOverSection}>
                <Button 
                  type="primary" 
                  onClick={() => setGameSession(null)}
                  size="large"
                >
                  Start New Game
                </Button>
              </div>
            )}
          </>
        )}

        {gameLoading && (
          <div className={styles.loadingOverlay}>
            <Spin size="large" />
            <Text>Processing move...</Text>
          </div>
        )}
      </Card>

      {/* Start New Game Modal */}
      <Modal
        title="Start New Game"
        open={showStartModal}
        onCancel={() => setShowStartModal(false)}
        footer={null}
        centered
      >
        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          <Text style={{ fontSize: '16px', marginBottom: '20px', display: 'block' }}>
            Who should go first?
          </Text>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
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
              Computer Goes First (O)
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default TicTacToe; 