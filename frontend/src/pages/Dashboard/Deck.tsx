import { useNavigate } from "react-router";
import { Button } from "#components/ui/button";

const Deck = () => {
  const navigate = useNavigate();

  return (
    <div className="">
      <Button onClick={() => navigate("/dashboard")}>Go back</Button>
      <div className="flex flex-col justify-center items-center">
      <img src="/coding.gif" alt="gif of a character coding" />
      <span className="text-4xl front-bold text-center">
        This page is under development
      </span>
      </div>
    </div>
  );
};

export default Deck;
