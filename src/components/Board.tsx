import React, { useState, useEffect } from 'react';
import Slot from './Slot';
import { loadStage, StageData } from '../utils/stageLoader';

type CandyType = 'red' | 'blue' | 'green' | 'yellow' | 'white';

interface SlotData {
  id: string;
  type: CandyType;
  isEmpty: boolean;
  receiveFrom: 'TOP' | 'BOTTOM' | 'LEFT' | 'RIGHT';
  isInteractable: boolean;
}

const Board: React.FC = () => {
  const BOARD_SIZE = 10;
  const [slots, setSlots] = useState<SlotData[][]>([]);
  const [stageData, setStageData] = useState<StageData | null>(null);
  const [loading, setLoading] = useState(true);

  // Load stage data on component mount
  useEffect(() => {
    const loadStageData = async () => {
      try {
        const data = await loadStage();
        setStageData(data);
        setLoading(false);
      } catch (error) {
        console.error('Failed to load stage:', error);
        setLoading(false);
      }
    };
    
    loadStageData();
  }, []);


  // Initialize the board based on stage data
  const initializeBoard = (stage: StageData): SlotData[][] => {
    const candyTypes: CandyType[] = ['red', 'blue', 'green', 'yellow', 'white'];
    const newSlots: SlotData[][] = [];

    for (let row = 0; row < BOARD_SIZE; row++) {
      const rowSlots: SlotData[] = [];
      
      for (let col = 0; col < BOARD_SIZE; col++) {
        const id = `${row}-${col}`;
        const stageValue = stage.stage[row][col];
        const isInteractable = stageValue === 'slots';
        
        if (isInteractable) {
          const randomCandy = candyTypes[Math.floor(Math.random() * candyTypes.length)];
          rowSlots.push({
            id,
            type: randomCandy,
            isEmpty: false,
            receiveFrom: 'TOP',
            isInteractable: true
          });
        } else {
          // null position - create non-interactable slot that consumes space
          rowSlots.push({
            id,
            type: 'red', // placeholder
            isEmpty: true,
            receiveFrom: 'TOP',
            isInteractable: false
          });
        }
      }
      newSlots.push(rowSlots);
    }

    return newSlots;
  };

  // Update slots when stage data changes
  useEffect(() => {
    if (stageData) {
      setSlots(initializeBoard(stageData));
    }
  }, [stageData]);

  // Handle slot click
  const handleSlotClick = (slotId: string) => {
    console.log(`Clicked slot: ${slotId}`);
    // TODO: Implement match-3 logic here
  };

  // Reset board function
  const resetBoard = () => {
    if (stageData) {
      setSlots(initializeBoard(stageData));
    }
  };

  if (loading) {
    return (
      <div className="board">
        <div className="board-header">
          <h2>Candy Match-3 Game</h2>
        </div>
        <div>Loading stage...</div>
      </div>
    );
  }

  return (
    <div className="board">
      <div className="board-header">
        <h2>Candy Match-3 Game</h2>
        <button onClick={resetBoard} className="reset-button">
          New Game
        </button>
      </div>
      
      <div className="board-grid">
        {slots.map((row, rowIndex) => {
          return (
            <div 
              key={rowIndex} 
              className="board-row"
            >
              {row.map((slot) => (
                <Slot
                  key={slot.id}
                  id={slot.id}
                  type={slot.type}
                  isEmpty={slot.isEmpty}
                  receiveFrom={slot.receiveFrom}
                  onSlotClick={slot.isInteractable ? handleSlotClick : undefined}
                  className={`board-slot ${!slot.isInteractable ? 'non-interactable' : ''}`}
                />
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Board;