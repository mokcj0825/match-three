import React from 'react';

type CandyType = 'red' | 'blue' | 'green' | 'yellow' | 'white';

interface SlotProps {
  id: string;
  type: CandyType; // The type of candy in this slot
  isEmpty: boolean;
  receiveFrom?: 'TOP' | 'BOTTOM' | 'LEFT' | 'RIGHT';
  onSlotClick?: (id: string) => void;
  className?: string;
}

const Slot: React.FC<SlotProps> = ({
  id,
  type,
  isEmpty,
  receiveFrom = 'TOP',
  onSlotClick,
  className = ''
}) => {
  const handleClick = () => {
    if (onSlotClick) {
      onSlotClick(id);
    }
  };

  return (
    <div
      className={`${className} ${isEmpty ? 'empty' : 'filled'}`}
      onClick={handleClick}
      data-receive-from={receiveFrom}
      data-slot-id={id}
      data-slot-type={type}
    >
      {!isEmpty && (
        <div className={`candy candy-${type}`}>
          {type}
        </div>
      )}
    </div>
  );
};

export default Slot;
