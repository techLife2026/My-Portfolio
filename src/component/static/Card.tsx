// import React from 'react'
import styled from "styled-components";

interface CardProps {
  image: string;
  title: string;
  price: string;
  description?: string;
}

const Card = ({ image, title, price, description }: CardProps) => {
  return (
    <CardHolder>
      <CardImage src={image} />
      <Down>
        <Title>{title}</Title>
        <Prices>${price}</Prices>
        <Description>{description}</Description>
      </Down>
    </CardHolder>
  );
};

export default Card;

const CardHolder = styled.div`
  width: 300px;
  height: 330px;
  box-shadow: 0 0 10px 0px gray;
  margin: 10px 0px 10px 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 20px;
`;

const CardImage = styled.img`
//   width: 280px;
  height: 170px;
  border-radius: 14px;
`;

const Down = styled.div`
  width: 280px;
`;
const Prices = styled.div`
  font-size: 17px;
  margin: 0;
`;
const Title = styled.div`
  font-size: 24px;
  color: orange;
`;
const Description = styled.div`
  font-size: 17px;
  color: orange;
  text-align: jusitfy;
  font-family: sans-serifs;
`;
