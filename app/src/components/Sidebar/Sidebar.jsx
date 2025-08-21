import {useState} from "react";
import PropTypes from "prop-types";

import { SidebarItem } from '../../SidebarItem';
import { ReactComponent as BurgerMenu } from '../../stories/assets/Sidebar/burger.svg';
import { ReactComponent as CloseIcon } from '../../stories/assets/Sidebar/closeIcon.svg';

import './sidebar.css';

export const Sidebar = ({ options }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const toggleSidebar = () => {
    if (!isOpen) {
      setIsVisible(true);
      setTimeout(() => setIsOpen(true), 10);
    } else {
      setIsOpen(false);
      setTimeout(() => setIsVisible(false), 500);
    }
  };

  return (
    <div className="barContainer">
      <div className="toogler" onClick={toggleSidebar}>
        {!isOpen ? <BurgerMenu /> : <CloseIcon />}
      </div>

      {
        isVisible
        &&
        <div className={`sidebar ${isOpen ? "openBar" : ""}`}>
          {options.map((option, index) => (
            <SidebarItem key={index} option={option} />
          ))}
        </div>
      }
    </div>
  );
};

Sidebar.propTypes = {
  options: PropTypes.array,
};
