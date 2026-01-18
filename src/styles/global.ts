import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap');

  /*! ===== RESET ===== */
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  button {
    background: none;
    border: none;
    cursor: pointer;
  }

  /*! ===== COMMON STYLES ===== */
  body {
    font-family: "Montserrat", sans-serif;
    background-color: #EAEAEA;
  }

  a {
    text-decoration: none;
  }

  li {
    list-style: none;
  }

  .container {
    max-width: 1110px;
    margin: 0 auto;
    padding: 0 15px;
  }

  .logo {
    font-size: 25px;
    font-weight: 700;
    color: #101010;
    text-decoration: none;
    
    &:hover {
      opacity: 0.8;
    }
  }

  /*! ===== HEADER ===== */
  .header .container {
    height: 60px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .header__list {
    display: flex;
    align-items: center;
    gap: 40px;
  }

  .header__list-link {
    position: relative;
    display: inline-block;
  }

  .header__badge {
    position: absolute;
    top: -8px;
    right: -8px;
    min-width: 18px;
    height: 18px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 15px;
    font-weight: 500;
    color: #fff;
    background-color: #FFA542;
  }

  .header__badge[hidden] {
    display: none;
  }

  /*! ===== CATALOG ===== */
  .catalog {
    margin-top: 28px;
  }

  .catalog__title {
    font-size: 20px;
    font-weight: 600;
    color: #838383;
    margin-bottom: 20px;
  }

  .catalog__list {
    margin-top: 20px;
    display: grid;
    grid-template-columns: repeat(3, 350px);
    gap: 30px;
    padding: 0;
    list-style: none;
  }

  /*! ===== FOOTER ===== */
  .footer {
    margin-top: 20px;
  }

  .footer .container {
    display: flex;
    justify-content: space-between;
    padding: 30px;
    background-color: #fff;
    border-radius: 30px 30px 0 0;
  }

  .footer__nav-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .footer__link {
    font-size: 17px;
    font-weight: 400;
    color: #000;
    
    &:hover {
      color: #FFA542;
    }
  }

  .footer__service {
    display: flex;
    flex-direction: column;
    gap: 35px;
  }

  .footer__socials-list {
    display: flex;
    gap: 18px;
  }

  .footer__socials-img {
    width: 30px;
    height: 30px;
  }
`;