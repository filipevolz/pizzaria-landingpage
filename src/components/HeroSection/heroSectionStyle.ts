import styled from "styled-components";
import heroImage from '../../assets/hero.png';

export const HeroSectionContainer = styled.section`
  background-image: url(${heroImage});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  min-height: 100vh;
  height: auto;
  width: 100%;
  flex: 1;
  display: flex;
  flex-direction: column;

  @media (max-width: 768px) {
    min-height: 80vh;
    background-position: center center;
  }
`

export const Logo = styled.h2`
  font-family: "Playfair Display", serif;
  font-size: 48px;
  font-weight: 700;
  color: #fff;
  text-transform: uppercase;

  @media (max-width: 1024px) {
    font-size: 36px;
  }

  @media (max-width: 768px) {
    font-size: 28px;
  }
`

export const Title = styled.h1`
  font-family: "Oleo Script", cursive;
  font-size: 80px;
  font-weight: 600;
  color: #fff;
  text-transform: uppercase;

  @media (max-width: 1024px) {
    font-size: 60px;
  }

  @media (max-width: 768px) {
    font-size: 40px;
  }

  @media (max-width: 480px) {
    font-size: 32px;
  }
`

export const TomatoIcon = styled.img`
  width: 210px;
  height: auto;
  filter: brightness(0) invert(1);
  opacity: 0.9;
  transform: rotate(5deg);
  z-index: 1;
  position: absolute;
  left: -160px;
  top: -100px;

  @media (max-width: 1024px) {
    display: none;
  }
`