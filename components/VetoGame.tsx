import React, { useState, useEffect, useMemo } from 'react';

const INITIAL_MAP_POOL = ["Sandstorm", "Undergrowth", "Site", "Bureau", "Lush", "Burg", "Industry"];

const VETO_SEQUENCE_BO3 = [
    { type: 'ban', team: 'player' }, 
    { type: 'ban', team: 'opponent' },
    { type: 'pick', team: 'player' }, 
    { type: 'pick', team: 'opponent' },
    { type: 'ban', team: 'player' },
    { type: 'ban', team: 'opponent' },
];

const VETO_SEQUENCE_BO5 = [
    { type: 'ban', team: 'player' },
    { type: 'ban', team: 'opponent' },
    { type: 'pick', team: 'player' },
    { type: 'pick', team: 'opponent' },
    { type: 'pick', team: 'player' },
    { type: 'pick', team: 'opponent' },
];

type TournamentStage = 'intro' | 'semi-finals' | 'intermission' | 'grand-finals' | 'results';
type GamePhase = 'veto' | 'outro' | 'gameplay';
type ActionLog = { user: string; action: 'banned' | 'picked'; map: string };
type WinnerState = 'win' | 'loss' | null;

const VetoGame: React.FC = () => {
    const [stage, setStage] = useState<TournamentStage>('intro');
    const [gamePhase, setGamePhase] = useState<GamePhase>('veto');
    const [step, setStep] = useState(0);
    const [maps, setMaps] = useState(INITIAL_MAP_POOL);
    const [banned, setBanned] = useState<string[]>([]);
    const [picked, setPicked] = useState<string[]>([]);
    const [actionLog, setActionLog] = useState<ActionLog[]>([]);
    const [isAnimating, setIsAnimating] = useState(false);
    const [grandFinalsOpponent, setGrandFinalsOpponent] = useState('');
    const [finalResult, setFinalResult] = useState<WinnerState>(null);

    const opponent = useMemo(() => {
        if (stage === 'semi-finals') return 'Team A';
        if (stage === 'grand-finals') return grandFinalsOpponent;
        return '';
    }, [stage, grandFinalsOpponent]);

    const vetoSequence = stage === 'semi-finals' ? VETO_SEQUENCE_BO3 : VETO_SEQUENCE_BO5;
    const currentAction = useMemo(() => vetoSequence[step], [vetoSequence, step]);
    const isPlayerTurn = gamePhase === 'veto' && currentAction?.team === 'player';
    
    const startSemiFinals = () => {
        const gfOpponent = Math.random() > 0.5 ? 'Team C' : 'Team D';
        setGrandFinalsOpponent(gfOpponent);
        setStage('semi-finals');
    };

    const startGrandFinals = () => {
        setStep(0);
        setMaps(INITIAL_MAP_POOL);
        setBanned([]);
        setPicked([]);
        setActionLog([]);
        setGamePhase('veto');
        setStage('grand-finals');
    };

    const handleAction = (map: string) => {
        if (!isPlayerTurn || !currentAction) return;

        if (currentAction.type === 'ban') {
            setBanned(prev => [...prev, map]);
            setActionLog(prev => [...prev, { user: 'You', action: 'banned', map }]);
        } else if (currentAction.type === 'pick') {
            setPicked(prev => [...prev, map]);
            setActionLog(prev => [...prev, { user: 'You', action: 'picked', map }]);
        }
        setMaps(prev => prev.filter(m => m !== map));
        setStep(prev => prev + 1);
    };
    
    useEffect(() => {
        if (gamePhase === 'veto' && currentAction?.team === 'opponent') {
            const timeoutId = setTimeout(() => {
                const availableMaps = maps.filter(m => !banned.includes(m) && !picked.includes(m));
                if (availableMaps.length === 0) return;
                const randomMap = availableMaps[Math.floor(Math.random() * availableMaps.length)];
                
                if (currentAction.type === 'ban') {
                    setBanned(prev => [...prev, randomMap]);
                    setActionLog(prev => [...prev, { user: opponent, action: 'banned', map: randomMap }]);
                } else if (currentAction.type === 'pick') {
                    setPicked(prev => [...prev, randomMap]);
                    setActionLog(prev => [...prev, { user: opponent, action: 'picked', map: randomMap }]);
                }
                setMaps(prev => prev.filter(m => m !== randomMap));
                setStep(prev => prev + 1);
            }, 1500);
            return () => clearTimeout(timeoutId);
        }

        if (gamePhase === 'veto' && step >= vetoSequence.length) {
             const timeoutId = setTimeout(() => setGamePhase('outro'), 1000);
             return () => clearTimeout(timeoutId);
        }
    }, [step, gamePhase, maps, banned, picked, currentAction, opponent, vetoSequence.length]);
    
    useEffect(() => {
        if (gamePhase !== 'gameplay') return;

        const gameplayTimeout = setTimeout(() => {
            if (stage === 'semi-finals') {
                setStage('intermission');
            } else if (stage === 'grand-finals') {
                setFinalResult(Math.random() > 0.5 ? 'win' : 'loss');
                setStage('results');
            }
        }, 3000);

        return () => clearTimeout(gameplayTimeout);
    }, [gamePhase, stage]);


    useEffect(() => {
        setIsAnimating(false);
        if (stage === 'results' || stage === 'intermission') {
            const animationTimeout = setTimeout(() => setIsAnimating(true), 100);
            return () => clearTimeout(animationTimeout);
        }
    }, [stage]);

    const resetGame = () => {
        setStage('intro');
        setGamePhase('veto');
        setStep(0);
        setMaps(INITIAL_MAP_POOL);
        setBanned([]);
        setPicked([]);
        setActionLog([]);
        setIsAnimating(false);
        setGrandFinalsOpponent('');
        setFinalResult(null);
    };
    
    const finalMapList = useMemo(() => {
        if (gamePhase !== 'outro') return [];
        const decider = maps.length > 0 ? maps[0] : null;
        const final = [...picked];
        if (decider) final.push(decider);
        return final;
    }, [gamePhase, maps, picked]);

    const Bracket = ({ isResultScreen = false }: { isResultScreen?: boolean }) => {
        const winner = finalResult === 'win' ? 'You' : grandFinalsOpponent;
        const isTeamCWinner = grandFinalsOpponent === 'Team C';
    
        const getTeamClass = (isWinner: boolean) => `border ${isWinner ? 'border-gray-500 text-white' : 'border-gray-600 text-gray-400'} bg-gray-800`;
        const getHighlightedTeamClass = (isWinner: boolean) => `border-2 ${isWinner ? 'border-green-400' : 'border-red-400'} bg-gray-700 font-bold`;
        
        const getGrandFinalTeamClass = (teamName: string) => {
            if (!isResultScreen) return 'border border-gray-600 bg-gray-800';
            return winner === teamName 
                ? 'border-2 border-green-400 bg-gray-700 font-bold'
                : 'border-2 border-red-400 bg-gray-700 font-bold';
        };

        return (
            <div className="flex justify-center items-center space-x-4 md:space-x-8 text-xs md:text-sm">
                <div className="flex flex-col space-y-12">
                    <div className="relative">
                        <div className={`flex flex-col space-y-2 items-center transition-opacity duration-500 ${isAnimating ? 'opacity-100' : 'opacity-0'}`}>
                            <div className={`p-2 rounded w-28 md:w-36 ${getHighlightedTeamClass(false)}`}>Team A</div>
                            <div className={`p-2 rounded w-28 md:w-36 ${getHighlightedTeamClass(true)}`}>You</div>
                        </div>
                        {/* Connector from winner (me) */}
                        <div style={{ top: 'calc(50% + 1.1rem)' }} className="absolute left-full flex items-center w-4 md:w-8">
                            <div className={`w-full h-px bg-green-400 transition-transform origin-left duration-500 delay-300 ${isAnimating ? 'scale-x-100' : 'scale-x-0'}`}></div>
                            <div className={`w-px h-12 bg-green-400 absolute bottom-0 translate-y-full left-full transition-transform origin-top duration-500 delay-500 ${isAnimating ? 'scale-y-100' : 'scale-y-0'}`}></div>
                        </div>
                    </div>
                    {/* Match 2 */}
                    <div className="relative">
                        <div className={`flex flex-col space-y-2 items-center transition-opacity duration-500 ${isAnimating ? 'opacity-100' : 'opacity-0'}`}>
                            <div className={`p-2 rounded w-28 md:w-36 ${getHighlightedTeamClass(isTeamCWinner)}`}>Team C</div>
                            <div className={`p-2 rounded w-28 md:w-36 ${getHighlightedTeamClass(!isTeamCWinner)}`}>Team D</div>
                        </div>
                        {/* Connector from winner (C or D) */}
                        <div style={{ top: isTeamCWinner ? 'calc(50% - 1.1rem)' : 'calc(50% + 1.1rem)' }} className="absolute left-full flex items-center w-4 md:w-8">
                            <div className={`w-full h-px bg-green-400 transition-transform origin-left duration-500 delay-300 ${isAnimating ? 'scale-x-100' : 'scale-x-0'}`}></div>
                            <div className={`w-px h-12 bg-green-400 absolute top-0 -translate-y-full left-full transition-transform origin-bottom duration-500 delay-500 ${isAnimating ? 'scale-y-100' : 'scale-y-0'}`}></div>
                        </div>
                    </div>
                </div>
    
                {/* GRAND-FINALS Connector */}
                <div className="relative h-full">
                     <div className={`w-4 md:w-8 h-px bg-green-400 absolute top-1/2 -translate-y-1/2 left-0 transition-transform origin-left duration-500 delay-700 ${isAnimating ? 'scale-x-100' : 'scale-x-0'}`}></div>
                </div>
    
                {/* GRAND-FINALS COLUMN */}
                <div className="relative">
                    <div className={`flex flex-col space-y-2 items-center transition-opacity duration-500 delay-[1200ms] ${isAnimating ? 'opacity-100' : 'opacity-0'}`}>
                        <div className={`p-2 rounded w-28 md:w-36 ${getGrandFinalTeamClass('You')}`}>You</div>
                        <div className={`p-2 rounded w-28 md:w-36 ${getGrandFinalTeamClass(grandFinalsOpponent)}`}>{grandFinalsOpponent}</div>
                    </div>
                    {/* Golden connector from the center of GF column */}
                    {isResultScreen && (
                        <div
                            style={{ top: '50%' }}
                            className="absolute left-full flex items-center w-4 md:w-8 -translate-y-1/2"
                        >
                            <div
                                className={`w-full h-px bg-amber-400 transition-transform origin-left duration-500 delay-[1500ms] ${
                                    isAnimating ? 'scale-x-100' : 'scale-x-0'
                                }`}
                            ></div>
                        </div>
                    )}
                </div>

                {/* WINNER COLUMN */}
                {isResultScreen && (
                    <div className={`transition-opacity duration-500 delay-[1800ms] ${isAnimating ? 'opacity-100' : 'opacity-0'}`}>
                         <div className="p-2 rounded w-28 md:w-36 border-2 border-amber-400 bg-gray-700 font-bold shadow-[0_0_15px_rgba(251,191,36,0.5)]">
                            {winner}
                        </div>
                    </div>
                )}
            </div>
        )
    }

    if (stage === 'intro') {
        return (
            <div className="text-center bg-[#36393f] p-8 rounded-lg">
                <h3 className="text-2xl font-bold text-[#B59410] mb-4">Tournament Simulation</h3>
                <p className="text-gray-300 mb-6">You are in the Semi-Finals. Win your match to proceed to the Best-of-5 Grand Finals Veto.</p>
                <div className="flex justify-center items-center space-x-4 text-sm text-center mb-8">
                    <div className="flex flex-col space-y-4">
                        <div className="p-2 border border-gray-600 rounded w-32">You vs. Team A</div>
                        <div className="p-2 border border-gray-600 rounded w-32">Team C vs. Team D</div>
                    </div>
                    <div className="text-gray-400">&rarr;</div>
                    <div className="p-3 border-2 border-[#B59410] rounded w-36 font-bold">Grand Finals</div>
                </div>
                <button onClick={startSemiFinals} className="bg-[#B59410] hover:bg-[#9c7f0e] text-white font-bold py-3 px-6 rounded-lg transition-colors duration-300">
                    Start Veto
                </button>
            </div>
        );
    }
    
    if (stage === 'intermission') {
        return (
             <div className="bg-[#36393f] p-8 rounded-lg font-sans text-gray-200 text-center">
                <h3 className="text-3xl font-black text-green-400 mb-6 uppercase tracking-wider">Semi-Final Victory</h3>
                <Bracket />
                <button onClick={startGrandFinals} className={`mt-8 bg-[#B59410] hover:bg-[#9c7f0e] text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 delay-[1500ms] ${isAnimating ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
                    Proceed to Grand Finals
                </button>
            </div>
        );
    }
    
    if (stage === 'results') {
        const winnerColor = finalResult === 'win' ? 'text-green-400' : 'text-red-400';

        return (
            <div className="bg-[#36393f] p-8 rounded-lg font-sans text-gray-200 text-center">
                <h2 className={`text-5xl font-black mb-6 transition-all duration-500 delay-300 ${winnerColor} ${isAnimating ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
                    {finalResult === 'win' ? 'YOU WIN!' : 'YOU LOSE!'}
                </h2>
                <Bracket isResultScreen={true} />
                <button onClick={resetGame} className={`mt-8 bg-[#B59410] hover:bg-[#9c7f0e] text-white font-bold py-2 px-6 rounded-lg transition-all duration-300 delay-[2000ms] ${isAnimating ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
                    Play Again
                </button>
            </div>
        )
    }

    if (gamePhase === 'gameplay') {
        return (
            <div className="relative bg-[#36393f] p-8 rounded-lg font-sans text-gray-200 h-64 flex flex-col items-center justify-center">
                <h3 className="text-2xl font-bold text-[#B59410] mb-4 animate-pulse">
                    SIMULATING {stage === 'semi-finals' ? 'SEMI-FINAL' : 'GRAND FINAL'}...
                </h3>
                <div className="w-full bg-gray-700 rounded-full h-2.5">
                    <div className="bg-[#B59410] h-2.5 rounded-full animate-[progress_3s_ease-in-out_forwards]"></div>
                </div>
            </div>
        )
    }

    return (
        <div className="bg-[#36393f] p-4 rounded-lg font-sans text-gray-200">
             {gamePhase === 'outro' && (
                <div className="bg-[#2f3136] p-4 rounded-lg text-center h-[380px] flex flex-col justify-center">
                    <h3 className="text-2xl font-bold text-green-400 mb-4">Veto Complete!</h3>
                    <p className="font-bold text-gray-300 mb-2 text-lg">Maps to be played:</p>
                    <div className="w-full max-w-xs mx-auto">
                        <ol className="text-left list-decimal list-inside text-lg text-[#B59410] font-bold space-y-2">
                           {finalMapList.map((map, index) => (
                                <li key={map} className="bg-gray-700/50 p-2 rounded">{map}</li>
                           ))}
                        </ol>
                    </div>
                    <button onClick={() => setGamePhase('gameplay')} className="mt-6 bg-[#B59410] hover:bg-[#9c7f0e] text-white font-bold py-2 px-5 rounded-lg transition-colors duration-300">
                        Simulate Match
                    </button>
                </div>
            )}

            {gamePhase === 'veto' && (
                <>
                    <div className="text-center mb-4 p-2 bg-[#2f3136] rounded-lg">
                        <h3 className="font-bold text-lg text-[#B59410]">
                            {stage === 'semi-finals' ? 'SEMI-FINALS: You vs. Team A' : `GRAND FINALS: You vs. ${grandFinalsOpponent}`}
                        </h3>
                    </div>
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-grow bg-[#2f3136] p-4 rounded-lg">
                            <h3 className="font-bold text-lg mb-2 text-white">Veto Log ({stage === 'semi-finals' ? 'Best of 3' : 'Best of 5'})</h3>
                            <div className="h-48 overflow-y-auto pr-2 space-y-2 text-sm">
                                {actionLog.map((log, i) => (
                                    <p key={i}>
                                        <span className="text-gray-400 mr-2">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span> 
                                        <strong className={log.user === 'You' ? 'text-[#B59410]' : 'text-red-400'}>{log.user}</strong>
                                        {' '}{log.action}{' '}
                                        <span className="font-semibold text-white">{log.map}</span>
                                    </p>
                                ))}
                            </div>
                        </div>
                        <div className="w-full md:w-72 bg-[#2f3136] p-4 rounded-lg">
                            <div className={`border-l-4 ${currentAction?.type === 'ban' ? 'border-red-500' : 'border-green-500'} pl-3`}>
                                <h4 className="font-bold text-white">
                                    {currentAction && `${currentAction.team === 'player' ? 'Your' : `${opponent}'s`} turn to ${currentAction.type.toUpperCase()}`}
                                </h4>
                                <div className="text-sm mt-2">
                                    <p className="font-semibold text-gray-300">Remaining:</p>
                                    <p className="text-gray-400">{maps.join(', ')}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                
                    <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {INITIAL_MAP_POOL.map(map => {
                            const isAvailable = maps.includes(map);
                            const actionType = currentAction?.type;
                            return (
                                <button
                                    key={map}
                                    disabled={!isPlayerTurn || !isAvailable}
                                    onClick={() => handleAction(map)}
                                    className={`w-full p-3 rounded-md font-semibold transition-all duration-200
                                        ${!isAvailable ? 'bg-gray-700 text-gray-500 line-through' : ''}
                                        ${isPlayerTurn && isAvailable && actionType === 'ban' ? 'bg-red-600 hover:bg-red-700 text-white' : ''}
                                        ${isPlayerTurn && isAvailable && actionType === 'pick' ? 'bg-green-600 hover:bg-green-700 text-white' : ''}
                                        ${!isPlayerTurn && isAvailable ? 'bg-gray-600 text-gray-400 cursor-wait' : ''}
                                    `}
                                >
                                    {map}
                                </button>
                            );
                        })}
                    </div>
                </>
            )}
        </div>
    );
};

export default VetoGame;