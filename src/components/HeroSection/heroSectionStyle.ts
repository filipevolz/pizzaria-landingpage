import styled from "styled-components";
import heroImage from '../../assets/hero.png';

export const HeroSectionContainer = styled.section`
  background-image: url(${heroImage});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  height: 100vh;
  width: 100%;
  flex: 1;
  display: flex;
  flex-direction: column;
`

export const Logo = styled.h2`
  font-family: "Playfair Display", serif;
  font-size: 48px;
  font-weight: 700;
  color: #fff;
  text-transform: uppercase;
`

export const Title = styled.h1`
  font-family: "Oleo Script", cursive;
  font-size: 80px;
  font-weight: 600;
  color: #fff;
  text-transform: uppercase;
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
`