import React, { useState, useEffect, useRef } from 'react';
import { Play, RefreshCw, Shuffle, Pause } from 'lucide-react';

const SortingVisualizer = () => {
    const [array, setArray] = useState([]);
    const [arraySize, setArraySize] = useState(50);
    const [isSorting, setIsSorting] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [speed, setSpeed] = useState(50);
    const [comparingIndices, setComparingIndices] = useState([]);
    const [swappingIndices, setSwappingIndices] = useState([]);
    const [sortedIndices, setSortedIndices] = useState([]);
    const [isComplete, setIsComplete] = useState(false);
    const pauseRef = useRef(false);
    const stopRef = useRef(false);

    useEffect(() => {
        generateArray();
    }, []);

    const generateArray = () => {
        const newArray = [];
        for (let i = 0; i < arraySize; i++) {
            newArray.push(Math.floor(Math.random() * 400) + 50);
        }
        setArray(newArray);
        setComparingIndices([]);
        setSwappingIndices([]);
        setSortedIndices([]);
        setIsComplete(false);
        setIsSorting(false);
        setIsPaused(false);
        stopRef.current = false;
    };

    const sleep = (ms) => {
        return new Promise(resolve => {
            const checkPause = () => {
                if (stopRef.current) {
                    resolve();
                    return;
                }
                if (!pauseRef.current) {
                    setTimeout(resolve, ms);
                } else {
                    setTimeout(checkPause, 100);
                }
            };
            checkPause();
        });
    };

    const bubbleSort = async () => {
        setIsSorting(true);
        setIsComplete(false);
        stopRef.current = false;
        const arr = [...array];
        const n = arr.length;

        for (let i = 0; i < n - 1; i++) {
            if (stopRef.current) break;

            for (let j = 0; j < n - i - 1; j++) {
                if (stopRef.current) break;

                setComparingIndices([j, j + 1]);
                await sleep(101 - speed);

                if (arr[j] > arr[j + 1]) {
                    setSwappingIndices([j, j + 1]);
                    await sleep(101 - speed);

                    [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                    setArray([...arr]);

                    await sleep(101 - speed);
                    setSwappingIndices([]);
                }

                setComparingIndices([]);
            }

            setSortedIndices(prev => [...prev, n - i - 1]);
        }

        if (!stopRef.current) {
            setSortedIndices(prev => [...prev, 0]);
            setIsComplete(true);
        }

        setComparingIndices([]);
        setSwappingIndices([]);
        setIsSorting(false);
        setIsPaused(false);
    };

    const handleStart = () => {
        if (isPaused) {
            pauseRef.current = false;
            setIsPaused(false);
        } else {
            bubbleSort();
        }
    };

    const handlePause = () => {
        pauseRef.current = true;
        setIsPaused(true);
    };

    const handleReset = () => {
        stopRef.current = true;
        pauseRef.current = false;
        setIsSorting(false);
        setIsPaused(false);
        setComparingIndices([]);
        setSwappingIndices([]);
        setSortedIndices([]);
        setIsComplete(false);
    };

    const getBarColor = (index) => {
        if (isComplete || sortedIndices.includes(index)) return '#10b981';
        if (swappingIndices.includes(index)) return '#f59e0b';
        if (comparingIndices.includes(index)) return '#ef4444';
        return '#3b82f6';
    };

    const maxValue = Math.max(...array, 450);

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white p-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-8">
                    <h1 className="text-5xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                        Sorting Algorithm Visualizer
                    </h1>
                    <p className="text-gray-400 text-lg">Bubble Sort Implementation</p>
                </div>

                <div className="bg-gray-800 rounded-2xl shadow-2xl p-8 mb-6">
                    <div className="flex flex-wrap gap-4 mb-8 items-center justify-center">
                        <button
                            onClick={handleStart}
                            disabled={isSorting && !isPaused}
                            className="flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg font-semibold transition-all transform hover:scale-105 active:scale-95"
                        >
                            <Play size={20} />
                            {isPaused ? 'Resume' : 'Start Sorting'}
                        </button>

                        <button
                            onClick={handlePause}
                            disabled={!isSorting || isPaused}
                            className="flex items-center gap-2 px-6 py-3 bg-yellow-600 hover:bg-yellow-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg font-semibold transition-all transform hover:scale-105 active:scale-95"
                        >
                            <Pause size={20} />
                            Pause
                        </button>

                        <button
                            onClick={handleReset}
                            disabled={!isSorting && !isComplete}
                            className="flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg font-semibold transition-all transform hover:scale-105 active:scale-95"
                        >
                            <RefreshCw size={20} />
                            Reset
                        </button>

                        <button
                            onClick={generateArray}
                            disabled={isSorting}
                            className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg font-semibold transition-all transform hover:scale-105 active:scale-95"
                        >
                            <Shuffle size={20} />
                            New Array
                        </button>
                    </div>

                    <div className="space-y-6 mb-8">
                        <div>
                            <div className="flex justify-between mb-2">
                                <label className="text-sm font-medium text-gray-300">Array Size: {arraySize}</label>
                            </div>
                            <input
                                type="range"
                                min="10"
                                max="100"
                                value={arraySize}
                                onChange={(e) => {
                                    setArraySize(Number(e.target.value));
                                }}
                                onMouseUp={generateArray}
                                onTouchEnd={generateArray}
                                disabled={isSorting}
                                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                            />
                        </div>

                        <div>
                            <div className="flex justify-between mb-2">
                                <label className="text-sm font-medium text-gray-300">Speed: {speed}%</label>
                            </div>
                            <input
                                type="range"
                                min="1"
                                max="100"
                                value={speed}
                                onChange={(e) => setSpeed(Number(e.target.value))}
                                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                            />
                        </div>
                    </div>

                    <div className="bg-gray-900 rounded-xl p-6 min-h-[450px] flex items-end justify-center gap-[2px] overflow-hidden">
                        {array.map((value, index) => (
                            <div
                                key={index}
                                className="transition-all duration-300 ease-in-out rounded-t"
                                style={{
                                    height: `${(value / maxValue) * 400}px`,
                                    width: `${Math.max(100 / arraySize, 2)}%`,
                                    backgroundColor: getBarColor(index),
                                    boxShadow: swappingIndices.includes(index)
                                        ? '0 0 20px rgba(245, 158, 11, 0.6)'
                                        : comparingIndices.includes(index)
                                            ? '0 0 20px rgba(239, 68, 68, 0.6)'
                                            : 'none'
                                }}
                            />
                        ))}
                    </div>

                    <div className="mt-6 flex flex-wrap gap-4 justify-center text-sm">
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 bg-blue-500 rounded"></div>
                            <span className="text-gray-300">Unsorted</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 bg-red-500 rounded"></div>
                            <span className="text-gray-300">Comparing</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 bg-amber-500 rounded"></div>
                            <span className="text-gray-300">Swapping</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 bg-green-500 rounded"></div>
                            <span className="text-gray-300">Sorted</span>
                        </div>
                    </div>
                </div>

                <div className="bg-gray-800 rounded-2xl shadow-2xl p-6">
                    <h2 className="text-2xl font-bold mb-4 text-blue-400">About Bubble Sort</h2>
                    <p className="text-gray-300 leading-relaxed">
                        Bubble Sort is a simple sorting algorithm that repeatedly steps through the list,
                        compares adjacent elements and swaps them if they're in the wrong order. The pass
                        through the list is repeated until the list is sorted. The algorithm gets its name
                        because smaller elements "bubble" to the top of the list.
                    </p>
                    <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-gray-900 p-4 rounded-lg">
                            <div className="text-sm text-gray-400">Time Complexity</div>
                            <div className="text-xl font-bold text-blue-400">O(n²)</div>
                        </div>
                        <div className="bg-gray-900 p-4 rounded-lg">
                            <div className="text-sm text-gray-400">Space Complexity</div>
                            <div className="text-xl font-bold text-purple-400">O(1)</div>
                        </div>
                        <div className="bg-gray-900 p-4 rounded-lg">
                            <div className="text-sm text-gray-400">Stability</div>
                            <div className="text-xl font-bold text-green-400">Stable</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SortingVisualizer;