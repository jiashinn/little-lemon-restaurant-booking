import { render, screen } from "@testing-library/react";
import FoodCard from "../components/FoodCard";

describe("FoodCard", () => {
  it("renders food name, description, price and image", () => {
    render(
      <FoodCard
        name="Pizza"
        description="Delicious cheese pizza"
        price="$12"
        imgSrc="/pizza.jpg"
      />,
    );

    expect(screen.getByText("Pizza")).toBeInTheDocument();
    expect(screen.getByText("Delicious cheese pizza")).toBeInTheDocument();
    expect(screen.getByText("$12")).toBeInTheDocument();
    expect(screen.getByAltText("Pizza")).toBeInTheDocument();
  });
});
