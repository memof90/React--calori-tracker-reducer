import CalorieDisplay from "./CalorieDisplay";
import { UseActivity } from "../hooks/useActivity";

const CalorieTracker = () => {
  const { caloriesConsumed, caloriesBurned, totalCalories } = UseActivity();

  return (
    <>
      <h2 className="text-4xl font-black text-white text-center">
        {" "}
        Summary Calories
      </h2>
      <div className="flex flex-col items-center md:flex-row md:justify-between gap-5 mt-10">
        <CalorieDisplay calories={caloriesConsumed} text="consumed" />
        <CalorieDisplay calories={caloriesBurned} text="burned" />
        <CalorieDisplay calories={totalCalories} text="Diference" />
      </div>
    </>
  );
};

export default CalorieTracker;
