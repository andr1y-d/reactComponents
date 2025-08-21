import {useRef, useState} from "react";

import { ReactComponent as MoreIcon } from './stories/assets/Sidebar/arrow.svg';

export const SidebarItem = ({ option }) => {
  const ref = useRef(null);
  const [isOpen, setIsOpen] = useState(false);

  const hasSub = option.subOptions && option.subOptions.length > 0;

  return (
    <div>
      <div className='item' onClick={() => hasSub && setIsOpen(!isOpen)} >
        {option.label}
        {
          hasSub
          &&
          <MoreIcon className={isOpen ? 'open' : 'closed'} />
        }
      </div>

      {
        hasSub
        &&
        <div
          ref={ref}
          className="subItemsContainer"
          style={{
            maxHeight: isOpen ? `${ref.current?.scrollHeight}px` : "0"
          }}
        >
          {option.subOptions.map((subOption, index) => (
            <SidebarItem key={index} option={subOption} />
          ))}
        </div>
      }
    </div>
  );
};