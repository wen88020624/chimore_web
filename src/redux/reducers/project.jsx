import {
  CLEAR_SELECTED_PROJECT,
  CREATE_CATEGORY,
  CREATE_CATEGORY_FAILURE,
  CREATE_CATEGORY_SUCCESS,
  CREATE_PROJECT,
  CREATE_PROJECT_FAILURE,
  CREATE_PROJECT_SUCCESS,
  DELETE_CATEGORY,
  DELETE_CATEGORY_FAILURE,
  DELETE_CATEGORY_SUCCESS,
  DELETE_PROJECT,
  DELETE_PROJECT_FAILURE,
  DELETE_PROJECT_SUCCESS,
  FETCH_PROJECT_BY_ID,
  FETCH_PROJECT_BY_ID_FAILURE,
  FETCH_PROJECT_BY_ID_SUCCESS,
  FETCH_PROJECT_DATA,
  FETCH_PROJECT_DATA_FAILURE,
  FETCH_PROJECT_DATA_SUCCESS,
  IMPORT_PROJECTS,
  IMPORT_PROJECTS_FAILURE,
  IMPORT_PROJECTS_SUCCESS,
  RESET_PROJECT_DATA,
  RESET_PROJECT_DATA_FAILURE,
  RESET_PROJECT_DATA_SUCCESS,
  UPDATE_CATEGORY,
  UPDATE_CATEGORY_FAILURE,
  UPDATE_CATEGORY_SUCCESS,
  UPDATE_PROJECT,
  UPDATE_PROJECT_FAILURE,
  UPDATE_PROJECT_SUCCESS,
} from "@redux/actions/project";

const initialState = {
  categories: [],
  projects: [],
  selectedProject: null,
  loading: false,
  saving: false,
  selectedProjectLoading: false,
  error: null,
  selectedProjectError: null,
  importResult: null,
};

export default function projectReducer(state, action) {
  const currentState = state ?? initialState;

  switch (action.type) {
    case FETCH_PROJECT_DATA:
      return { ...currentState, loading: true, error: null };
    case FETCH_PROJECT_DATA_SUCCESS:
    case RESET_PROJECT_DATA_SUCCESS:
      return {
        ...currentState,
        loading: false,
        saving: false,
        categories: action.payload.categories,
        projects: action.payload.projects,
        error: null,
      };
    case FETCH_PROJECT_DATA_FAILURE:
      return { ...currentState, loading: false, error: action.error };

    case FETCH_PROJECT_BY_ID:
      return {
        ...currentState,
        selectedProjectLoading: true,
        selectedProjectError: null,
        selectedProject: null,
      };
    case FETCH_PROJECT_BY_ID_SUCCESS:
      return {
        ...currentState,
        selectedProjectLoading: false,
        selectedProject: action.payload,
        selectedProjectError: null,
      };
    case FETCH_PROJECT_BY_ID_FAILURE:
      return {
        ...currentState,
        selectedProjectLoading: false,
        selectedProject: null,
        selectedProjectError: action.error,
      };
    case CLEAR_SELECTED_PROJECT:
      return {
        ...currentState,
        selectedProject: null,
        selectedProjectLoading: false,
        selectedProjectError: null,
      };

    case CREATE_PROJECT:
    case UPDATE_PROJECT:
    case DELETE_PROJECT:
    case CREATE_CATEGORY:
    case UPDATE_CATEGORY:
    case DELETE_CATEGORY:
    case RESET_PROJECT_DATA:
    case IMPORT_PROJECTS:
      return {
        ...currentState,
        saving: true,
        error: null,
        importResult: null,
      };

    case CREATE_PROJECT_SUCCESS:
    case UPDATE_PROJECT_SUCCESS:
    case DELETE_PROJECT_SUCCESS:
    case CREATE_CATEGORY_SUCCESS:
    case UPDATE_CATEGORY_SUCCESS:
    case DELETE_CATEGORY_SUCCESS:
      return {
        ...currentState,
        saving: false,
        categories: action.payload.categories,
        projects: action.payload.projects,
        selectedProject:
          currentState.selectedProject &&
          action.payload.projects.some(
            (project) => project.id === currentState.selectedProject.id,
          )
            ? action.payload.projects.find(
                (project) => project.id === currentState.selectedProject.id,
              )
            : currentState.selectedProject,
        error: null,
      };

    case IMPORT_PROJECTS_SUCCESS:
      return {
        ...currentState,
        saving: false,
        categories: action.payload.categories,
        projects: action.payload.projects,
        importResult: action.payload.importResult,
        error: null,
      };

    case CREATE_PROJECT_FAILURE:
    case UPDATE_PROJECT_FAILURE:
    case DELETE_PROJECT_FAILURE:
    case CREATE_CATEGORY_FAILURE:
    case UPDATE_CATEGORY_FAILURE:
    case DELETE_CATEGORY_FAILURE:
    case RESET_PROJECT_DATA_FAILURE:
    case IMPORT_PROJECTS_FAILURE:
      return { ...currentState, saving: false, error: action.error };

    default:
      return currentState;
  }
}
