import React, { useRef, useEffect, useState } from "react";
import "../style/navbar.css";

export function Navbar() {
  const menuRef = useRef(null);
  const menuBorderRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(1);

  const firstLoad = useRef(true);

  useEffect(() => {
    const menuBorder = menuBorderRef.current;

    if (firstLoad.current) {
      // Primeiro carregamento: sem transição
      menuBorder.style.transition = "none";
      offsetMenuBorder();

      // Ativa a transição para os próximos cliques
      requestAnimationFrame(() => {
        menuBorder.style.transition = "";
        firstLoad.current = false;
      });
    } else {
      // Depois do primeiro carregamento: desliza normalmente
      offsetMenuBorder();
    }

    const handleResize = () => {
      menuBorder.style.transition = "none";
      offsetMenuBorder();
      requestAnimationFrame(() => {
        menuBorder.style.transition = "";
      });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [activeIndex]);

  const offsetMenuBorder = () => {
    const menu = menuRef.current;
    const menuBorder = menuBorderRef.current;
    const activeItem = menu.children[activeIndex];

    if (!activeItem || !menuBorder) return;

    // Pega posição do item ativo e do menu na viewport
    const offsetActiveItem = activeItem.getBoundingClientRect();
    const offsetMenu = menu.getBoundingClientRect();

    // Calcula posição relativa do item dentro do menu
    const left =
      Math.floor(
        offsetActiveItem.left -
          offsetMenu.left -
          (menuBorder.offsetWidth - offsetActiveItem.width) / 2
      ) + "px";

    // Move a borda para centralizar no item ativo
    menuBorder.style.transform = `translate3d(${left}, 0, 0)`;
  };

  const handleClick = (index) => {
    menuRef.current.style.removeProperty("--timeOut");
    setActiveIndex(index);
  };

  return (
    <>
      <menu className="menu" ref={menuRef}>
        <button
          className={`menu__item${activeIndex === 0 ? " active" : ""}`}
          style={{ "--bgColorItem": "#ff8c00" }}
          onClick={() => handleClick(0)}
        >
          <svg className="icon" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M18 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0ZM3 19.235v-.11a6.375 6.375 0 0 1 12.75 0v.109A12.318 12.318 0 0 1 9.374 21c-2.331 0-4.512-.645-6.374-1.766Z"
            />
          </svg>
        </button>
        <button
          className={`menu__item${activeIndex === 1 ? " active" : ""}`}
          style={{ "--bgColorItem": "#e0b115" }}
          onClick={() => handleClick(1)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className="icon"
            fill="#fff" // ou remova para usar o stroke
          >
            <path d="M11.47 3.841a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.061l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 1 0 1.061 1.06l8.69-8.689Z" />
            <path d="m12 5.432 8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z" />
          </svg>
        </button>
        <button
          className={`menu__item${activeIndex === 2 ? " active" : ""}`}
          style={{ "--bgColorItem": "#65ddb7" }}
          onClick={() => handleClick(2)}
        >
          <svg className="icon" viewBox="0 0 24 24">
            <path
              d="M5.1,3.9h13.9c0.6,0,1.2,0.5,1.2,1.2v13.9c0,0.6-0.5,1.2-1.2,1.2H5.1c-0.6,0-1.2-0.5-1.2-1.2V5.1
          C3.9,4.4,4.4,3.9,5.1,3.9z"
            />
            <path d="M5.5,20l9.9-9.9l4.7,4.7" />
            <path d="M10.4,8.8c0,0.9-0.7,1.6-1.6,1.6c-0.9,0-1.6-0.7-1.6-1.6C7.3,8,8,7.3,8.9,7.3C9.7,7.3,10.4,8,10.4,8.8z" />
          </svg>
        </button>
        <div className="menu__border" ref={menuBorderRef}></div>
      </menu>
      <div className="svg-container">
        <svg viewBox="0 0 202.9 45.5">
          <clipPath
            id="menu"
            clipPathUnits="objectBoundingBox"
            transform="scale(0.0049285362247413 0.021978021978022)"
          >
            <path
              d="M6.7,0.0c5.7-0.1,14.1,0.4,23.3,4c5.7,2.3,9.9,5,18.1,10.5c10.7,7.1,11.8,9.2,20.6,14.3c5,2.9,9.2,5.2,15.2,7
          c7.1,2.1,13.3,2.3,17.6,2.1c4.2,0.2,10.5-0.1,17.6-2.1c6.1-1.8,10.2-4.1,15.2-7c8.8-5,9.9-7.1,20.6-14.3c8.3-5.5,12.4-8.2,18.1-10.5
          c9.2-3.6,17.6-4.2,23.3-4H6.7z"
            />
          </clipPath>
        </svg>
      </div>
    </>
  );
}

export default Navbar;
