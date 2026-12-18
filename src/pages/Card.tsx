// import React from 'react'

import styled from "styled-components";
import Card from "../../src/component/static/Card";
import mine from "../../src/assets/IMG/oranges.png";
import bag from "../../src/assets/IMG/bag.png";
import cap from "../../src/assets/IMG/cap.png";
import clothes from "../../src/assets/IMG/clothes.png";

const AllCards = () => {
  return (
    <AllCard>
      <Text>See All Product</Text>
      <CardsHold>
        <Card
          image={mine}
          description="this sneakers is for both male and female"
          price="30.99"
          title="Sneakers"
        />
        <Card  image={bag} price="40.00" description="this bag is for only female" title="Bag" />
        <div  style={style.me}>

        </div>
        <Card
          image={cap}
          description="this cap is for olny male"
          price="12.49"
          title="Cap"
        />
        <Card
          image={clothes}
          description="this clothes is for both male and female"
          price="20.92"
          title="Clothes"
        />
      </CardsHold>
    </AllCard>
  );
};

export default AllCards;
const style = {
  me: {
    width: "100px",

  }
}
const AllCard = styled.div`
  width: 100%;
  height: 75vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const CardsHold = styled.div`
  width: 90%;
  height: 90%;
  display: flex;
  justify-content: center;
`;
const Text = styled.div`
  font-size: 30px;
`;
