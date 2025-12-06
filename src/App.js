import React, { useState, useEffect } from "react";
import wall from "./assets/wall.png";
import coin from "./assets/coin.png";
import pacmann from "./assets/pacman.png";
import bg from "./assets/bg.png";
import ghostImg from "./assets/ghost1.png"; // Corrected ghost image
import "./App.css";

const PacManGame = () => {
    const [pacman, setPacman] = useState({ x: 6, y: 4 });
    const [ghost, setGhost] = useState({ x: 7, y: 7 });
    const [gameOver, setGameOver] = useState(false);

    const [map, setMap] = useState([
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 1],
        [1, 2, 1, 1, 1, 2, 1, 2, 1, 1, 1, 2, 1],
        [1, 2, 1, 2, 2, 2, 2, 2, 2, 2, 1, 2, 1],
        [1, 2, 2, 2, 1, 1, 5, 1, 1, 2, 2, 2, 1],
        [1, 2, 1, 2, 2, 2, 2, 2, 2, 2, 1, 2, 1],
        [1, 2, 1, 1, 2, 2, 1, 2, 2, 1, 1, 2, 1],
        [1, 2, 2, 2, 2, 2, 1, 4, 2, 2, 2, 2, 1],
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    ]);

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (gameOver) return;

            const moveMap = {
                37: { dx: -1, dy: 0 }, // Left
                38: { dx: 0, dy: -1 }, // Up
                39: { dx: 1, dy: 0 }, // Right
                40: { dx: 0, dy: 1 }, // Down
            };

            const move = moveMap[event.keyCode];
            if (!move) return;

            const newX = pacman.x + move.dx;
            const newY = pacman.y + move.dy;

            if (map[newY] && map[newY][newX] !== 1) {
                setMap((prevMap) => {
                    const newMap = prevMap.map((row, rowIndex) =>
                        row.map((cell, colIndex) => {
                            if (rowIndex === pacman.y && colIndex === pacman.x) return 3; // Leave ground
                            if (rowIndex === newY && colIndex === newX) return 5; // Pac-Man moves here
                            return cell;
                        })
                    );

                    return newMap;
                });

                setPacman({ x: newX, y: newY });

                moveGhost(newX, newY);
            }

            checkWinCondition();
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [pacman, gameOver, map]); // Added dependencies here

    const moveGhost = (pacX, pacY) => {
        if (gameOver) return;

        const possibleMoves = [
            { dx: -1, dy: 0 }, // Left
            { dx: 1, dy: 0 }, // Right
            { dx: 0, dy: -1 }, // Up
            { dx: 0, dy: 1 }, // Down
        ];

        let bestMove = possibleMoves[0];
        let minDist = Infinity;

        for (const move of possibleMoves) {
            const newX = ghost.x + move.dx;
            const newY = ghost.y + move.dy;

            if (map[newY] && map[newY][newX] !== 1) {
                const distance = Math.abs(pacX - newX) + Math.abs(pacY - newY);
                if (distance < minDist) {
                    minDist = distance;
                    bestMove = move;
                }
            }
        }

        const newGhostX = ghost.x + bestMove.dx;
        const newGhostY = ghost.y + bestMove.dy;

        if (map[newGhostY] && map[newGhostY][newGhostX] !== 1) {
            setMap((prevMap) =>
                prevMap.map((row, rowIndex) =>
                    row.map((cell, colIndex) => {
                        if (rowIndex === ghost.y && colIndex === ghost.x) return 3; // Leave ground
                        if (rowIndex === newGhostY && colIndex === newGhostX) return 4; // Move ghost
                        return cell;
                    })
                )
            );

            setGhost({ x: newGhostX, y: newGhostY });

            if (newGhostX === pacX && newGhostY === pacY) {
                setGameOver(true);
                alert("Game over! The ghost caught you.");
            }
        }
    };

    const checkWinCondition = () => {
        if (!map.some((row) => row.includes(2))) {
            setGameOver(true);
            alert("Congratulations! You collected all the coins. You win!");
        }
    };

    return (
        <div id="world" style={{ backgroundColor: "white" }}>
            {map.map((row, rowIndex) => (
                <div key={rowIndex}>
                    {row.map((cell, colIndex) => (
                        <div
                            key={colIndex}
                            className={
                                cell === 1
                                    ? "wall"
                                    : cell === 2
                                    ? "coin"
                                    : cell === 3
                                    ? "ground"
                                    : cell === 4
                                    ? "ghost"
                                    : cell === 5
                                    ? "pacman"
                                    : null
                            }
                            style={
                                cell === 1
                                    ? { backgroundImage: `url(${wall})` }
                                    : cell === 2
                                    ? { backgroundImage: `url(${coin})` }
                                    : cell === 3
                                    ? { backgroundImage: `url(${bg})` }
                                    : cell === 4
                                    ? { backgroundImage: `url(${ghostImg})` } // Using ghost1.png
                                    : cell === 5
                                    ? { backgroundImage: `url(${pacmann})` }
                                    : null
                            }
                        ></div>
                    ))}
                </div>
            ))}
        </div>
    );
};

export default PacManGame;
