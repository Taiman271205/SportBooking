import React, { useState, useRef } from 'react';
import { Link } from "react-router-dom";
import './Timer.css';

function Timer() {
    const [time, setTime] = useState(0);
    const [running, setRunning] = useState(false);
    const [savedTimes, setSavedTimes] = useState([]);
    const intervalRef = useRef(null);

    const startTimer = () => {
        if (!running) {
            setRunning(true);
            intervalRef.current = setInterval(() => {
                setTime(prev => prev + 10); // 10 ms increment
            }, 10);
        }
    };

    const pauseTimer = () => {
        clearInterval(intervalRef.current);
        setRunning(false);
    };

    const resetTimer = () => {
        clearInterval(intervalRef.current);
        setTime(0);
        setRunning(false);
    };

    const saveTime = () => {
        const formatted = formatTime(time);
        setSavedTimes([...savedTimes, formatted]);
    };

    const formatTime = (ms) => {
        const hours = Math.floor(ms / 3600000);
        const minutes = Math.floor((ms % 3600000) / 60000);
        const seconds = Math.floor((ms % 60000) / 1000);
        const milliseconds = Math.floor((ms % 1000) / 10);
        return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}.${pad(milliseconds)}`;
    };

    const pad = (num) => num.toString().padStart(2, '0');

    return (
        <div className="oboi">
            <div className="leftnavbar">
                <ul>
                    <Link to="/Home">🏠Home</Link>
                    <Link to="/About">📰About</Link>
                    <Link to="/Arena">🏟️Arena</Link>
                    <Link to="/Timer">⏲️Timer</Link>
                </ul>
            </div>

            <h2>Дайынсыз ба?</h2>

            <div className="group">
                <div className="times">
                    <h3>Сағат</h3>
                    <p>{pad(Math.floor(time / 3600000))}</p>
                </div>

                <div className="times">
                    <h3>Минуты</h3>
                    <p>{pad(Math.floor((time % 3600000) / 60000))}</p>
                </div>

                <div className="times">
                    <h3>Секунды</h3>
                    <p>{pad(Math.floor((time % 60000) / 1000))}</p>
                </div>

                <div className="times">
                    <h3>Милисекунды</h3>
                    <p>{pad(Math.floor((time % 1000) / 10))}</p>
                </div>
            </div>

            <div className="button-group">
                <button onClick={startTimer}>Бастау</button>
                <button onClick={pauseTimer}>Үзіліс</button>
                <button onClick={resetTimer}>Өшіру</button>
                <button onClick={saveTime}>Сақтау</button>
            </div>

            <ul>
                {savedTimes.map((saved, index) => (
                    <li key={index}>{saved}</li>
                ))}
            </ul>
        </div>
    );
}

export default Timer;
