import { Activity } from "../types";

export type ActivityActions =
  | { type: "save-activity"; payload: { newActivity: Activity } }
  | { type: "set-activeId"; payload: { id: Activity["id"] } }
  | { type: "remove-activity"; payload: { id: Activity["id"] } }
  | { type: "restart-app" };

export type ActivityState = {
  activities: Activity[];
  activeId: Activity["id"];
};

const localStorageActivities = (): Activity[] => {
  const activities = localStorage.getItem("activities");
  return activities ? JSON.parse(activities) : [];
};

export const initialState: ActivityState = {
  activities: localStorageActivities(),
  activeId: "",
};

export const activityReducer = (
  state: ActivityState = initialState,
  action: ActivityActions
): ActivityState => {
  switch (action.type) {
    case "save-activity": {
      const { newActivity } = action.payload;
      let updatedActivities: Activity[] = [];

      if (state.activeId) {
        // Aseguramos que newActivity tenga el id correcto
        const activityToUpdate = { ...newActivity, id: state.activeId };

        updatedActivities = state.activities.map((activity) =>
          activity.id === state.activeId ? activityToUpdate : activity
        );
      } else {
        updatedActivities = [...state.activities, newActivity];
      }

      return {
        ...state,
        activities: updatedActivities,
        activeId: "", // Resetear activeId después de guardar
      };
    }
    case "set-activeId": {
      return {
        ...state,
        activeId: action.payload.id,
      };
    }

    case "remove-activity": {
      return {
        ...state,
        activities: state.activities.filter(
          (activity) => activity.id != action.payload.id
        ),
      };
    }
    case "restart-app": {
        return {
            activities: [],
            activeId: ''
        }
    }

    default:
      return state;
  }
};
